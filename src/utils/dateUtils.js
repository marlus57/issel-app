import { format, startOfMonth, endOfMonth, eachDayOfInterval, getYear, getMonth } from 'date-fns';
import { es } from 'date-fns/locale';

// Format date to YYYY-MM-DD
export const formatDateToString = (date) => {
    return format(date, 'yyyy-MM-dd');
};

// Parse string to Date
export const parseStringToDate = (dateString) => {
    return new Date(dateString);
};

// Format date for display
export const formatDateForDisplay = (dateString) => {
    const date = parseStringToDate(dateString);
    return format(date, 'dd/MM/yyyy', { locale: es });
};

// Get month name in Spanish
export const getMonthName = (month) => {
    const date = new Date(2024, month - 1, 1);
    return format(date, 'MMMM', { locale: es });
};

// Get days in month
export const getDaysInMonth = (year, month) => {
    const start = startOfMonth(new Date(year, month - 1, 1));
    const end = endOfMonth(new Date(year, month - 1, 1));
    return eachDayOfInterval({ start, end });
};

// Get current year and month
export const getCurrentYearMonth = () => {
    const now = new Date();
    return {
        year: getYear(now),
        month: getMonth(now) + 1, // getMonth returns 0-11, we need 1-12
    };
};

// Check if date is today
export const isToday = (dateString) => {
    const today = formatDateToString(new Date());
    return dateString === today;
};

// Get all months in a year
export const getMonthsInYear = () => {
    return Array.from({ length: 12 }, (_, i) => i + 1);
};
