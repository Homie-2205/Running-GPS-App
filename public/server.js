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

// Start empty until the sender transmits real coordinates
let latestLocation = null;

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  // Send the latest known location immediately if one has been received
  if (latestLocation) {
    socket.emit('recibir_ubicacion', latestLocation);
  }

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

// Broadcast the copied coordinates to receiver.html every 3 seconds
setInterval(() => {
  if (latestLocation) {
    io.emit('recibir_ubicacion', latestLocation);
  }
}, 3000);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
