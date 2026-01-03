import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { ShiftProvider } from './src/context/ShiftContext';
import { AppNavigator } from './src/navigation/AppNavigator';

export default function App() {
    return (
        <ShiftProvider>
            <AppNavigator />
            <StatusBar style="light" />
        </ShiftProvider>
    );
}
