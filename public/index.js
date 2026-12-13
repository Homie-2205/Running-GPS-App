import { LeafletMap, TileLayer, Marker } from 'leaflet';
import 'leaflet/styles.css';

// Initialize the map map view
const map = new LeafletMap('map').setView([51.505, -0.09], 13);

// Initialize openstreetmap layers
new TileLayer('https://openstreetmap.org{z}/{x}/{y}.png', {
	maxZoom: 19,
	attribution: '&copy; <a href="https://openstreetmap.org">OpenStreetMap</a>'
}).addTo(map);

// DOM Elements
const loadLocationBtn = document.getElementById('loadLocationBtn');

// Function to fetch data from backend and plot on map
async function fetchMarkerFromBackend() {
    try {
        const response = await fetch('http://localhost:3000/api/coordinates');
        if (!response.ok) throw new Error('Network error pulling backend data');
        
        const data = await response.json();
        
        // Pin marker using backend variables
        const marker = new Marker([data.latitude, data.longitude]).addTo(map);
        
        // Optional popup binding
        marker.bindPopup(`<b>${data.name}</b><br>Lat: ${data.latitude}, Lon: ${data.longitude}`).openPopup();
        
        // Pan map smoothly to the new backend coordinate
        map.setView([data.latitude, data.longitude], 14);

    } catch (error) {
        console.error('Failed to update map from backend:', error);
        alert('Could not reach backend server.');
    }
}

// Event Listener
loadLocationBtn.addEventListener('click', fetchMarkerFromBackend);
