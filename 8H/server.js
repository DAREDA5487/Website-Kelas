const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// In-memory storage (untuk demo, bisa diganti dengan database)
let dataStorage = {
    struktur: [],
    anggota: [],
    piket: [],
    pelajaran: [],
    pengumuman: []
};

// Load initial data from localStorage simulation
function loadInitialData() {
    // Data awal bisa di-load dari file JSON atau database
    dataStorage.pengumuman = [{
        id: '1',
        judul: 'Selamat Datang di Website Kelas 8H',
        isi: 'Website ini dibuat untuk memudahkan komunikasi dan informasi antar siswa kelas 8H. Silakan gunakan fitur-fitur yang tersedia.',
        tanggal: new Date().toISOString().split('T')[0]
    }];
}

loadInitialData();

// REST API endpoints
app.get('/api/data/:type', (req, res) => {
    const type = req.params.type;
    if (dataStorage[type]) {
        res.json(dataStorage[type]);
    } else {
        res.status(404).json({ error: 'Data type not found' });
    }
});

app.post('/api/data/:type', (req, res) => {
    const type = req.params.type;
    const data = req.body;
    
    if (!dataStorage[type]) {
        return res.status(404).json({ error: 'Data type not found' });
    }
    
    // Handle update or create
    if (data.id) {
        const index = dataStorage[type].findIndex(item => item.id === data.id);
        if (index !== -1) {
            dataStorage[type][index] = data;
        } else {
            dataStorage[type].push(data);
        }
    } else {
        data.id = Date.now().toString();
        dataStorage[type].push(data);
    }
    
    // Broadcast changes to all connected clients
    io.emit('data-updated', { type, data: dataStorage[type] });
    
    res.json({ success: true, data: dataStorage[type] });
});

app.delete('/api/data/:type/:id', (req, res) => {
    const type = req.params.type;
    const id = req.params.id;
    
    if (!dataStorage[type]) {
        return res.status(404).json({ error: 'Data type not found' });
    }
    
    dataStorage[type] = dataStorage[type].filter(item => item.id !== id);
    
    // Broadcast changes to all connected clients
    io.emit('data-updated', { type, data: dataStorage[type] });
    
    res.json({ success: true, data: dataStorage[type] });
});

// Socket.IO connection handling
io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);
    
    // Send current data to newly connected client
    socket.emit('initial-data', dataStorage);
    
    socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
    });
    
    // Handle real-time data updates
    socket.on('update-data', (data) => {
        const { type, action, payload } = data;
        
        switch (action) {
            case 'add':
                payload.id = Date.now().toString();
                dataStorage[type].push(payload);
                break;
            case 'update':
                const index = dataStorage[type].findIndex(item => item.id === payload.id);
                if (index !== -1) {
                    dataStorage[type][index] = payload;
                }
                break;
            case 'delete':
                dataStorage[type] = dataStorage[type].filter(item => item.id !== payload.id);
                break;
        }
        
        // Broadcast to all clients
        io.emit('data-updated', { type, data: dataStorage[type] });
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Open http://localhost:${PORT} to access the website`);
});
