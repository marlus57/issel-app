// Color palette and theme for the Work Shift App

export const colors = {
    // Primary colors
    primary: '#2E7D32', // Green
    primaryLight: '#66BB6A',
    primaryDark: '#1B5E20',

    // Shift type colors
    shiftMorning: '#FFA726', // Yellow/Gold
    shiftAfternoon: '#FF7043', // Orange
    shiftNight: '#5C6BC0', // Blue
    shiftHours24: '#66BB6A', // Green

    // UI colors
    background: '#F5F5F5',
    surface: '#FFFFFF',
    text: '#212121',
    textSecondary: '#757575',
    border: '#E0E0E0',
    disabled: '#BDBDBD',

    // Status colors
    success: '#4CAF50',
    error: '#F44336',
    warning: '#FF9800',
    info: '#2196F3',

    // Calendar colors
    today: '#E3F2FD',
    selected: '#C8E6C9',
};

// Get color for shift type
export const getShiftColor = (shiftType) => {
    switch (shiftType) {
        case 'morning':
            return colors.shiftMorning;
        case 'afternoon':
            return colors.shiftAfternoon;
        case 'night':
            return colors.shiftNight;
        case 'hours_24':
            return colors.shiftHours24;
        default:
            return colors.primary;
    }
};

// Get lighter version of shift color for backgrounds
export const getShiftColorLight = (shiftType) => {
    const baseColor = getShiftColor(shiftType);
    // Add transparency
    return baseColor + '20'; // 20 in hex = 12.5% opacity
};
