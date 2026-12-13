import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();

// Render dynamically provides a port via process.env.PORT. Fallback to 3000 locally.
const PORT = process.env.PORT || 3000;

// Setup directory paths for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());

// 1. API Endpoints
app.get('/api/coordinates', (req, res) => {
    res.json({
        name: "London Eye",
        latitude: 51.5033,
        longitude: -0.1195
    });
});

// 2. Serve static frontend assets built by Vite (production mode)
app.use(express.static(path.join(__dirname, 'dist')));

// Fallback route: Send index.html for any frontend client-side routing
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
