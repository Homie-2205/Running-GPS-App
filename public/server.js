

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

// Serve static files from the root directory (optional, remove if you don't want backend files exposed)
app.use(express.static(__dirname));

// Explicit routes pointing to the root directory
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.htm'));
});

app.get('/receiver', (req, res) => {
  res.sendFile(path.join(__dirname, 'receiver.html'));
});

// Store latest coordinates (fallback: Palmira, Valle del Cauca)
let latestLocation = { lat: 3.5394, lng: -76.3036 };

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  // Send the latest known location immediately when receiver connects
  socket.emit('recibir_ubicacion', latestLocation);

  // Receive coordinates from index.htm
  socket.on('enviar_ubicacion', (data) => {
    if (data && typeof data.lat === 'number' && typeof data.lng === 'number') {
      latestLocation = { lat: data.lat, lng: data.lng };
    }
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Broadcast coordinates to receiver.html every 3 seconds
setInterval(() => {
  io.emit('recibir_ubicacion', latestLocation);
}, 3000);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
