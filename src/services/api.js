import { io } from 'socket.io-client';
import API_CONFIG from '../config/api.config';

class ApiService {
    constructor() {
        this.socket = null;
        this.connected = false;
        this.listeners = new Map();
    }

    // Connect to Socket.io server
    connect() {
        if (this.socket) return;

        this.socket = io(API_CONFIG.BASE_URL, {
            transports: ['websocket'],
            reconnection: true,
            reconnectionDelay: 1000,
            reconnectionAttempts: 10
        });

        this.socket.on('connect', () => {
            console.log('✅ Connected to server');
            this.connected = true;
        });

        this.socket.on('disconnect', () => {
            console.log('❌ Disconnected from server');
            this.connected = false;
        });

        this.socket.on('connect_error', (error) => {
            console.error('Connection error:', error);
        });

        return this.socket;
    }

    // Disconnect from server
    disconnect() {
        if (this.socket) {
            this.socket.disconnect();
            this.socket = null;
            this.connected = false;
        }
    }

    // Listen to server events
    on(event, callback) {
        if (!this.socket) this.connect();
        this.socket.on(event, callback);
        this.listeners.set(event, callback);
    }

    // Remove event listener
    off(event) {
        if (this.socket && this.listeners.has(event)) {
            this.socket.off(event, this.listeners.get(event));
            this.listeners.delete(event);
        }
    }

    // REST API Methods

    async getAllShifts() {
        try {
            const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.SHIFTS}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            const data = await response.json();

            if (data.success) {
                return data.shifts;
            } else {
                throw new Error(data.error || 'Failed to fetch shifts');
            }
        } catch (error) {
            console.error('Error fetching shifts:', error);
            throw error;
        }
    }

    async createShift(shift) {
        try {
            const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.SHIFTS}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(shift),
            });

            const data = await response.json();

            if (data.success) {
                return data.shift;
            } else {
                throw new Error(data.error || 'Failed to create shift');
            }
        } catch (error) {
            console.error('Error creating shift:', error);
            throw error;
        }
    }

    async updateShift(id, shiftData) {
        try {
            const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.SHIFTS}/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(shiftData),
            });

            const data = await response.json();

            if (data.success) {
                return data.shift;
            } else {
                throw new Error(data.error || 'Failed to update shift');
            }
        } catch (error) {
            console.error('Error updating shift:', error);
            throw error;
        }
    }

    async deleteShift(id) {
        try {
            const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.SHIFTS}/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            const data = await response.json();

            if (data.success) {
                return true;
            } else {
                throw new Error(data.error || 'Failed to delete shift');
            }
        } catch (error) {
            console.error('Error deleting shift:', error);
            throw error;
        }
    }

    async checkHealth() {
        try {
            const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.HEALTH}`);
            const data = await response.json();
            return data.status === 'ok';
        } catch (error) {
            console.error('Health check failed:', error);
            return false;
        }
    }
}

export default new ApiService();
