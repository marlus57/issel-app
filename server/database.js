const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'shifts.json');

class Database {
    constructor() {
        this.ensureDbExists();
    }

    ensureDbExists() {
        if (!fs.existsSync(DB_FILE)) {
            fs.writeFileSync(DB_FILE, JSON.stringify({ shifts: [] }, null, 2));
        }
    }

    readShifts() {
        try {
            const data = fs.readFileSync(DB_FILE, 'utf8');
            return JSON.parse(data).shifts || [];
        } catch (error) {
            console.error('Error reading shifts:', error);
            return [];
        }
    }

    writeShifts(shifts) {
        try {
            fs.writeFileSync(DB_FILE, JSON.stringify({ shifts }, null, 2));
            return true;
        } catch (error) {
            console.error('Error writing shifts:', error);
            return false;
        }
    }

    getAllShifts() {
        return this.readShifts();
    }

    addShift(shift) {
        const shifts = this.readShifts();
        shifts.push(shift);
        this.writeShifts(shifts);
        return shift;
    }

    updateShift(id, shiftData) {
        const shifts = this.readShifts();
        const index = shifts.findIndex(s => s.id === id);

        if (index !== -1) {
            shifts[index] = { ...shifts[index], ...shiftData };
            this.writeShifts(shifts);
            return shifts[index];
        }
        return null;
    }

    deleteShift(id) {
        const shifts = this.readShifts();
        const filtered = shifts.filter(s => s.id !== id);

        if (filtered.length < shifts.length) {
            this.writeShifts(filtered);
            return true;
        }
        return false;
    }
}

module.exports = new Database();
