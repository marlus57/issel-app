import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import { useShifts } from '../context/ShiftContext';
import { colors, getShiftColor } from '../theme/colors';
import { getMonthsInYear, getMonthName } from '../utils/dateUtils';

const { width } = Dimensions.get('window');
const MONTH_CARD_WIDTH = (width - 48) / 3; // 3 columns with padding

export const AnnualCalendarScreen = ({ navigation }) => {
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
    const { getShiftsByMonth, getShiftsByYear } = useShifts();

    const yearShifts = getShiftsByYear(selectedYear);
    const months = getMonthsInYear();

    const getMonthShiftCount = (month) => {
        return getShiftsByMonth(selectedYear, month).length;
    };

    const getMonthShiftColors = (month) => {
        const shifts = getShiftsByMonth(selectedYear, month);
        const uniqueColors = new Set();
        shifts.forEach((shift) => {
            uniqueColors.add(getShiftColor(shift.shiftType));
        });
        return Array.from(uniqueColors).slice(0, 3); // Max 3 colors to display
    };

    const handleMonthPress = (month) => {
        navigation.navigate('Monthly', {
            initialDate: `${selectedYear}-${String(month).padStart(2, '0')}-01`,
        });
    };

    const handleYearChange = (direction) => {
        setSelectedYear((prev) => (direction === 'prev' ? prev - 1 : prev + 1));
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity
                    onPress={() => handleYearChange('prev')}
                    style={styles.yearButton}
                >
                    <Text style={styles.yearButtonText}>‹</Text>
                </TouchableOpacity>

                <Text style={styles.yearTitle}>{selectedYear}</Text>

                <TouchableOpacity
                    onPress={() => handleYearChange('next')}
                    style={styles.yearButton}
                >
                    <Text style={styles.yearButtonText}>›</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.statsContainer}>
                <Text style={styles.statsText}>
                    Total de turnos: {yearShifts.length}
                </Text>
            </View>

            <ScrollView style={styles.scrollView} contentContainerStyle={styles.monthsGrid}>
                {months.map((month) => {
                    const shiftCount = getMonthShiftCount(month);
                    const shiftColors = getMonthShiftColors(month);

                    return (
                        <TouchableOpacity
                            key={month}
                            style={styles.monthCard}
                            onPress={() => handleMonthPress(month)}
                        >
                            <Text style={styles.monthName}>
                                {getMonthName(month).charAt(0).toUpperCase() +
                                    getMonthName(month).slice(1)}
                            </Text>

                            <View style={styles.shiftCountContainer}>
                                <Text style={styles.shiftCount}>{shiftCount}</Text>
                                <Text style={styles.shiftCountLabel}>
                                    {shiftCount === 1 ? 'turno' : 'turnos'}
                                </Text>
                            </View>

                            {shiftColors.length > 0 && (
                                <View style={styles.colorIndicators}>
                                    {shiftColors.map((color, index) => (
                                        <View
                                            key={index}
                                            style={[styles.colorDot, { backgroundColor: color }]}
                                        />
                                    ))}
                                </View>
                            )}
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        backgroundColor: colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    yearButton: {
        width: 44,
        height: 44,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 22,
        backgroundColor: colors.primary,
    },
    yearButtonText: {
        fontSize: 28,
        color: colors.surface,
        fontWeight: 'bold',
    },
    yearTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.text,
    },
    statsContainer: {
        padding: 16,
        backgroundColor: colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    statsText: {
        fontSize: 16,
        color: colors.textSecondary,
        textAlign: 'center',
    },
    scrollView: {
        flex: 1,
    },
    monthsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        padding: 12,
    },
    monthCard: {
        width: MONTH_CARD_WIDTH,
        aspectRatio: 1,
        backgroundColor: colors.surface,
        margin: 4,
        borderRadius: 12,
        padding: 12,
        justifyContent: 'space-between',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    monthName: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.text,
        textAlign: 'center',
    },
    shiftCountContainer: {
        alignItems: 'center',
    },
    shiftCount: {
        fontSize: 32,
        fontWeight: 'bold',
        color: colors.primary,
    },
    shiftCountLabel: {
        fontSize: 12,
        color: colors.textSecondary,
    },
    colorIndicators: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 4,
    },
    colorDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
});
