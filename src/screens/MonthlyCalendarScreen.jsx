import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Alert,
} from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useShifts } from '../context/ShiftContext';
import { colors, getShiftColor } from '../theme/colors';
import { formatDateToString, getCurrentYearMonth, formatDateForDisplay } from '../utils/dateUtils';
import { ShiftTypeLabels, PersonLabels } from '../types';

export const MonthlyCalendarScreen = ({ navigation }) => {
    const { shifts, getShiftsByDate, deleteShift } = useShifts();
    const [selectedDate, setSelectedDate] = useState(formatDateToString(new Date()));

    // Create marked dates for the calendar
    const markedDates = {};
    shifts.forEach((shift) => {
        if (!markedDates[shift.date]) {
            markedDates[shift.date] = {
                marked: true,
                dots: [],
            };
        }
        markedDates[shift.date].dots.push({
            color: getShiftColor(shift.shiftType),
        });
    });

    // Highlight selected date
    if (selectedDate) {
        markedDates[selectedDate] = {
            ...markedDates[selectedDate],
            selected: true,
            selectedColor: colors.primary,
        };
    }

    const dayShifts = getShiftsByDate(selectedDate);

    const handleDeleteShift = (shiftId) => {
        Alert.alert(
            'Eliminar Turno',
            '¿Estás seguro de que quieres eliminar este turno?',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Eliminar',
                    style: 'destructive',
                    onPress: () => deleteShift(shiftId),
                },
            ]
        );
    };

    return (
        <View style={styles.container}>
            <Calendar
                current={selectedDate}
                onDayPress={(day) => setSelectedDate(day.dateString)}
                markedDates={markedDates}
                markingType="multi-dot"
                theme={{
                    backgroundColor: colors.background,
                    calendarBackground: colors.surface,
                    textSectionTitleColor: colors.primary,
                    selectedDayBackgroundColor: colors.primary,
                    selectedDayTextColor: colors.surface,
                    todayTextColor: colors.primary,
                    dayTextColor: colors.text,
                    textDisabledColor: colors.disabled,
                    monthTextColor: colors.text,
                    arrowColor: colors.primary,
                }}
            />

            <View style={styles.shiftsContainer}>
                <Text style={styles.dateTitle}>
                    {formatDateForDisplay(selectedDate)}
                </Text>

                <ScrollView style={styles.shiftsList}>
                    {dayShifts.length === 0 ? (
                        <Text style={styles.noShiftsText}>
                            No hay turnos para este día
                        </Text>
                    ) : (
                        dayShifts.map((shift) => (
                            <View
                                key={shift.id}
                                style={[
                                    styles.shiftCard,
                                    { borderLeftColor: getShiftColor(shift.shiftType) },
                                ]}
                            >
                                <View style={styles.shiftHeader}>
                                    <View>
                                        <Text style={styles.shiftPerson}>
                                            {PersonLabels[shift.person]}
                                        </Text>
                                        <Text style={styles.shiftType}>
                                            {ShiftTypeLabels[shift.shiftType]}
                                        </Text>
                                    </View>
                                    <TouchableOpacity
                                        onPress={() => handleDeleteShift(shift.id)}
                                        style={styles.deleteButton}
                                    >
                                        <Text style={styles.deleteButtonText}>✕</Text>
                                    </TouchableOpacity>
                                </View>
                                {shift.notes && (
                                    <Text style={styles.shiftNotes}>{shift.notes}</Text>
                                )}
                            </View>
                        ))
                    )}
                </ScrollView>

                <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => navigation.navigate('CreateShift', { date: selectedDate })}
                >
                    <Text style={styles.addButtonText}>+ Añadir Turno</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    shiftsContainer: {
        flex: 1,
        padding: 16,
    },
    dateTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 16,
    },
    shiftsList: {
        flex: 1,
    },
    noShiftsText: {
        textAlign: 'center',
        color: colors.textSecondary,
        fontSize: 16,
        marginTop: 20,
    },
    shiftCard: {
        backgroundColor: colors.surface,
        padding: 16,
        marginBottom: 12,
        borderRadius: 8,
        borderLeftWidth: 4,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
    },
    shiftHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    shiftPerson: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text,
        marginBottom: 4,
    },
    shiftType: {
        fontSize: 14,
        color: colors.textSecondary,
    },
    shiftNotes: {
        marginTop: 8,
        fontSize: 14,
        color: colors.textSecondary,
        fontStyle: 'italic',
    },
    deleteButton: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: colors.error,
        justifyContent: 'center',
        alignItems: 'center',
    },
    deleteButtonText: {
        color: colors.surface,
        fontSize: 18,
        fontWeight: 'bold',
    },
    addButton: {
        backgroundColor: colors.primary,
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 16,
    },
    addButtonText: {
        color: colors.surface,
        fontSize: 16,
        fontWeight: 'bold',
    },
});
