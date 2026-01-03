const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const database = require('./database');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST', 'PUT', 'DELETE']
    }
});

const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// REST API Endpoints

// Get all shifts
app.get('/api/shifts', (req, res) => {
    try {
        const shifts = database.getAllShifts();
        res.json({ success: true, shifts });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Add new shift
app.post('/api/shifts', (req, res) => {
    try {
        const shift = database.addShift(req.body);

        // Emit to all connected clients
        io.emit('shift:created', shift);

        res.json({ success: true, shift });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Update shift
app.put('/api/shifts/:id', (req, res) => {
    try {
        const { id } = req.params;
        const updatedShift = database.updateShift(id, req.body);

        if (updatedShift) {
            // Emit to all connected clients
            io.emit('shift:updated', updatedShift);
            res.json({ success: true, shift: updatedShift });
        } else {
            res.status(404).json({ success: false, error: 'Shift not found' });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Delete shift
app.delete('/api/shifts/:id', (req, res) => {
    try {
        const { id } = req.params;
        const deleted = database.deleteShift(id);

        if (deleted) {
            // Emit to all connected clients
            io.emit('shift:deleted', id);
            res.json({ success: true, id });
        } else {
            res.status(404).json({ success: false, error: 'Shift not found' });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'Issel server is running' });
});

// Socket.io connection handling
io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);

    // Send current shifts to newly connected client
    const shifts = database.getAllShifts();
    socket.emit('shifts:sync', shifts);

    socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
    });
});

// Start server
server.listen(PORT, () => {
    console.log(`✅ Issel server running on port ${PORT}`);
    console.log(`📡 Socket.io enabled for real-time sync`);
    console.log(`🔗 API: http://localhost:${PORT}/api/shifts`);
});
