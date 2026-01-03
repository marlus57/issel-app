import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { MonthlyCalendarScreen } from '../screens/MonthlyCalendarScreen';
import { AnnualCalendarScreen } from '../screens/AnnualCalendarScreen';
import { CreateShiftScreen } from '../screens/CreateShiftScreen';
import { colors } from '../theme/colors';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const TabNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textSecondary,
                tabBarStyle: {
                    backgroundColor: colors.surface,
                    borderTopColor: colors.border,
                },
                headerStyle: {
                    backgroundColor: colors.primary,
                },
                headerTintColor: colors.surface,
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
            }}
        >
            <Tab.Screen
                name="Monthly"
                component={MonthlyCalendarScreen}
                options={{
                    title: 'Calendario Mensual',
                    tabBarLabel: 'Mes',
                    tabBarIcon: ({ color, size }) => (
                        <Text style={{ fontSize: size, color }}>📅</Text>
                    ),
                }}
            />
            <Tab.Screen
                name="Annual"
                component={AnnualCalendarScreen}
                options={{
                    title: 'Calendario Anual',
                    tabBarLabel: 'Año',
                    tabBarIcon: ({ color, size }) => (
                        <Text style={{ fontSize: size, color }}>📆</Text>
                    ),
                }}
            />
        </Tab.Navigator>
    );
};

export const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerStyle: {
                        backgroundColor: colors.primary,
                    },
                    headerTintColor: colors.surface,
                    headerTitleStyle: {
                        fontWeight: 'bold',
                    },
                }}
            >
                <Stack.Screen
                    name="Main"
                    component={TabNavigator}
                    options={{ headerShown: false }}
                />
                <Stack.Screen
                    name="CreateShift"
                    component={CreateShiftScreen}
                    options={{
                        title: 'Crear Turno',
                        presentation: 'modal',
                    }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
};
