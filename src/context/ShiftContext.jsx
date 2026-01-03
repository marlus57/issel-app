import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { formatDateToString } from '../utils/dateUtils';
import apiService from '../services/api';

const STORAGE_KEY = '@work_shifts';

const ShiftContext = createContext(undefined);

export const useShifts = () => {
    const context = useContext(ShiftContext);
    if (!context) {
        throw new Error('useShifts must be used within ShiftProvider');
    }
    return context;
};

export const ShiftProvider = ({ children }) => {
    const [shifts, setShifts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isOnline, setIsOnline] = useState(false);

    // Initialize connection and sync
    useEffect(() => {
        initializeApp();

        return () => {
            apiService.disconnect();
        };
    }, []);

    const initializeApp = async () => {
        try {
            // Load from local cache first
            await loadLocalShifts();

            // Try to connect to server
            await connectToServer();
        } catch (error) {
            console.error('Error initializing app:', error);
        } finally {
            setLoading(false);
        }
    };

    const connectToServer = async () => {
        try {
            // Check if server is available
            const isHealthy = await apiService.checkHealth();

            if (isHealthy) {
                setIsOnline(true);

                // Connect Socket.io
                apiService.connect();

                // Sync with server
                const serverShifts = await apiService.getAllShifts();
                setShifts(serverShifts);
                await saveLocalShifts(serverShifts);

                // Listen to real-time events
                setupRealtimeListeners();

                console.log('✅ Connected to backend');
            } else {
                setIsOnline(false);
                console.log('⚠️ Server not available, using offline mode');
            }
        } catch (error) {
            setIsOnline(false);
            console.log('⚠️ Failed to connect to server, using offline mode');
        }
    };

    const setupRealtimeListeners = () => {
        // Listen for shifts sync (initial data)
        apiService.on('shifts:sync', (serverShifts) => {
            setShifts(serverShifts);
            saveLocalShifts(serverShifts);
        });

        // Listen for new shifts created by other users
        apiService.on('shift:created', (shift) => {
            setShifts(prev => {
                const exists = prev.find(s => s.id === shift.id);
                if (!exists) {
                    const updated = [...prev, shift];
                    saveLocalShifts(updated);
                    return updated;
                }
                return prev;
            });
        });

        // Listen for shift updates
        apiService.on('shift:updated', (updatedShift) => {
            setShifts(prev => {
                const updated = prev.map(shift =>
                    shift.id === updatedShift.id ? updatedShift : shift
                );
                saveLocalShifts(updated);
                return updated;
            });
        });

        // Listen for shift deletions
        apiService.on('shift:deleted', (deletedId) => {
            setShifts(prev => {
                const updated = prev.filter(shift => shift.id !== deletedId);
                saveLocalShifts(updated);
                return updated;
            });
        });
    };

    // Load shifts from AsyncStorage (offline cache)
    const loadLocalShifts = async () => {
        try {
            const storedShifts = await AsyncStorage.getItem(STORAGE_KEY);
            if (storedShifts) {
                setShifts(JSON.parse(storedShifts));
            }
        } catch (error) {
            console.error('Error loading local shifts:', error);
        }
    };

    // Save shifts to AsyncStorage (offline cache)
    const saveLocalShifts = async (shiftsToSave) => {
        try {
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(shiftsToSave));
        } catch (error) {
            console.error('Error saving local shifts:', error);
        }
    };

    // Add a new shift
    const addShift = async (shiftData) => {
        const newShift = {
            ...shiftData,
            id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        };

        if (isOnline) {
            try {
                // Send to server (server will emit to all clients)
                await apiService.createShift(newShift);
            } catch (error) {
                console.error('Error creating shift on server:', error);
                // Fallback to local
                const updatedShifts = [...shifts, newShift];
                setShifts(updatedShifts);
                await saveLocalShifts(updatedShifts);
            }
        } else {
            // Offline mode: save locally
            const updatedShifts = [...shifts, newShift];
            setShifts(updatedShifts);
            await saveLocalShifts(updatedShifts);
        }
    };

    // Update an existing shift
    const updateShift = async (id, shiftData) => {
        if (isOnline) {
            try {
                // Send to server (server will emit to all clients)
                await apiService.updateShift(id, shiftData);
            } catch (error) {
                console.error('Error updating shift on server:', error);
                // Fallback to local
                const updatedShifts = shifts.map((shift) =>
                    shift.id === id ? { ...shift, ...shiftData } : shift
                );
                setShifts(updatedShifts);
                await saveLocalShifts(updatedShifts);
            }
        } else {
            // Offline mode: save locally
            const updatedShifts = shifts.map((shift) =>
                shift.id === id ? { ...shift, ...shiftData } : shift
            );
            setShifts(updatedShifts);
            await saveLocalShifts(updatedShifts);
        }
    };

    // Delete a shift
    const deleteShift = async (id) => {
        if (isOnline) {
            try {
                // Send to server (server will emit to all clients)
                await apiService.deleteShift(id);
            } catch (error) {
                console.error('Error deleting shift on server:', error);
                // Fallback to local
                const updatedShifts = shifts.filter((shift) => shift.id !== id);
                setShifts(updatedShifts);
                await saveLocalShifts(updatedShifts);
            }
        } else {
            // Offline mode: save locally
            const updatedShifts = shifts.filter((shift) => shift.id !== id);
            setShifts(updatedShifts);
            await saveLocalShifts(updatedShifts);
        }
    };

    // Get shifts for a specific date
    const getShiftsByDate = (date) => {
        return shifts.filter((shift) => shift.date === date);
    };

    // Get shifts for a specific month
    const getShiftsByMonth = (year, month) => {
        return shifts.filter((shift) => {
            const shiftDate = new Date(shift.date);
            return (
                shiftDate.getFullYear() === year &&
                shiftDate.getMonth() + 1 === month
            );
        });
    };

    // Get shifts for a specific year
    const getShiftsByYear = (year) => {
        return shifts.filter((shift) => {
            const shiftDate = new Date(shift.date);
            return shiftDate.getFullYear() === year;
        });
    };

    const value = {
        shifts,
        addShift,
        updateShift,
        deleteShift,
        getShiftsByDate,
        getShiftsByMonth,
        getShiftsByYear,
        loading,
        isOnline,
    };

    return (
        <ShiftContext.Provider value={value}>{children}</ShiftContext.Provider>
    );
};
