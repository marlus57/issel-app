import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
    Alert,
} from 'react-native';
import { useShifts } from '../context/ShiftContext';
import { colors, getShiftColor } from '../theme/colors';
import { Person, ShiftType, PersonLabels, ShiftTypeLabels, getAvailableShiftTypes } from '../types';
import { formatDateToString } from '../utils/dateUtils';

export const CreateShiftScreen = ({ navigation, route }) => {
    const { addShift } = useShifts();
    const initialDate = route.params?.date || formatDateToString(new Date());

    const [selectedPerson, setSelectedPerson] = useState(null);
    const [selectedShiftType, setSelectedShiftType] = useState(null);
    const [selectedDate] = useState(initialDate);
    const [notes, setNotes] = useState('');

    const handlePersonSelect = (person) => {
        setSelectedPerson(person);
        // Reset shift type when person changes
        setSelectedShiftType(null);
    };

    const handleSubmit = async () => {
        if (!selectedPerson || !selectedShiftType) {
            Alert.alert('Error', 'Por favor selecciona una persona y tipo de turno');
            return;
        }

        try {
            await addShift({
                date: selectedDate,
                person: selectedPerson,
                shiftType: selectedShiftType,
                notes: notes.trim() || undefined,
            });

            Alert.alert('Éxito', 'Turno creado correctamente', [
                {
                    text: 'OK',
                    onPress: () => navigation.goBack(),
                },
            ]);
        } catch (error) {
            Alert.alert('Error', 'No se pudo crear el turno');
        }
    };

    const availableShiftTypes = selectedPerson
        ? getAvailableShiftTypes(selectedPerson)
        : [];

    return (
        <ScrollView style={styles.container}>
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Fecha</Text>
                <View style={styles.dateContainer}>
                    <Text style={styles.dateText}>{selectedDate}</Text>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Seleccionar Persona</Text>
                <View style={styles.optionsContainer}>
                    {[Person.PERSON_1, Person.PERSON_2].map((person) => (
                        <TouchableOpacity
                            key={person}
                            style={[
                                styles.optionButton,
                                selectedPerson === person && styles.optionButtonSelected,
                            ]}
                            onPress={() => handlePersonSelect(person)}
                        >
                            <View style={styles.optionContent}>
                                <View style={styles.optionIcon}>
                                    <Text style={styles.optionIconText}>
                                        {person === Person.PERSON_1 ? '👤' : '👥'}
                                    </Text>
                                </View>
                                <Text
                                    style={[
                                        styles.optionText,
                                        selectedPerson === person && styles.optionTextSelected,
                                    ]}
                                >
                                    {PersonLabels[person]}
                                </Text>
                            </View>
                            {person === Person.PERSON_1 && (
                                <Text style={styles.optionSubtext}>Turnos de 8h</Text>
                            )}
                            {person === Person.PERSON_2 && (
                                <Text style={styles.optionSubtext}>Turnos de 24h</Text>
                            )}
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            {selectedPerson && (
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Tipo de Turno</Text>
                    <View style={styles.optionsContainer}>
                        {availableShiftTypes.map((shiftType) => (
                            <TouchableOpacity
                                key={shiftType}
                                style={[
                                    styles.shiftTypeButton,
                                    selectedShiftType === shiftType && {
                                        backgroundColor: getShiftColor(shiftType),
                                        borderColor: getShiftColor(shiftType),
                                    },
                                ]}
                                onPress={() => setSelectedShiftType(shiftType)}
                            >
                                <View
                                    style={[
                                        styles.shiftTypeIndicator,
                                        { backgroundColor: getShiftColor(shiftType) },
                                    ]}
                                />
                                <Text
                                    style={[
                                        styles.shiftTypeText,
                                        selectedShiftType === shiftType && styles.shiftTypeTextSelected,
                                    ]}
                                >
                                    {ShiftTypeLabels[shiftType]}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            )}

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Notas (Opcional)</Text>
                <TextInput
                    style={styles.notesInput}
                    multiline
                    numberOfLines={4}
                    placeholder="Añade notas sobre este turno..."
                    value={notes}
                    onChangeText={setNotes}
                    placeholderTextColor={colors.textSecondary}
                />
            </View>

            <TouchableOpacity
                style={[
                    styles.submitButton,
                    (!selectedPerson || !selectedShiftType) && styles.submitButtonDisabled,
                ]}
                onPress={handleSubmit}
                disabled={!selectedPerson || !selectedShiftType}
            >
                <Text style={styles.submitButtonText}>Crear Turno</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => navigation.goBack()}
            >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: 16,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.text,
        marginBottom: 12,
    },
    dateContainer: {
        backgroundColor: colors.surface,
        padding: 16,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.border,
    },
    dateText: {
        fontSize: 16,
        color: colors.text,
        textAlign: 'center',
    },
    optionsContainer: {
        gap: 12,
    },
    optionButton: {
        backgroundColor: colors.surface,
        padding: 16,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: colors.border,
    },
    optionButtonSelected: {
        borderColor: colors.primary,
        backgroundColor: colors.primary + '10',
    },
    optionContent: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    optionIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.background,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    optionIconText: {
        fontSize: 20,
    },
    optionText: {
        fontSize: 16,
        color: colors.text,
        fontWeight: '500',
    },
    optionTextSelected: {
        color: colors.primary,
        fontWeight: '600',
    },
    optionSubtext: {
        fontSize: 14,
        color: colors.textSecondary,
        marginLeft: 52,
    },
    shiftTypeButton: {
        backgroundColor: colors.surface,
        padding: 16,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: colors.border,
        flexDirection: 'row',
        alignItems: 'center',
    },
    shiftTypeIndicator: {
        width: 24,
        height: 24,
        borderRadius: 12,
        marginRight: 12,
    },
    shiftTypeText: {
        fontSize: 16,
        color: colors.text,
        fontWeight: '500',
    },
    shiftTypeTextSelected: {
        color: colors.surface,
        fontWeight: '600',
    },
    notesInput: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        color: colors.text,
        textAlignVertical: 'top',
        minHeight: 100,
    },
    submitButton: {
        backgroundColor: colors.primary,
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 8,
    },
    submitButtonDisabled: {
        backgroundColor: colors.disabled,
    },
    submitButtonText: {
        color: colors.surface,
        fontSize: 18,
        fontWeight: 'bold',
    },
    cancelButton: {
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 12,
        marginBottom: 24,
    },
    cancelButtonText: {
        color: colors.textSecondary,
        fontSize: 16,
    },
});
