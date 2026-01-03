// Types and interfaces for the Work Shift App

export const ShiftType = {
  MORNING: 'morning',
  AFTERNOON: 'afternoon',
  NIGHT: 'night',
  HOURS_24: 'hours_24',
};

export const Person = {
  PERSON_1: 'person_1', // Turnos de 8 horas (mañana, tarde, noche)
  PERSON_2: 'person_2', // Turnos de 24 horas
};

// Shift type labels
export const ShiftTypeLabels = {
  [ShiftType.MORNING]: 'Mañana',
  [ShiftType.AFTERNOON]: 'Tarde',
  [ShiftType.NIGHT]: 'Noche',
  [ShiftType.HOURS_24]: '24 Horas',
};

// Person labels
export const PersonLabels = {
  [Person.PERSON_1]: 'Isel',
  [Person.PERSON_2]: 'Isra',
};

// Get available shift types for a person
export const getAvailableShiftTypes = (person) => {
  if (person === Person.PERSON_1) {
    return [ShiftType.MORNING, ShiftType.AFTERNOON, ShiftType.NIGHT];
  }
  return [ShiftType.HOURS_24];
};
