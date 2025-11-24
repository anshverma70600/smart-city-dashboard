// Initialize map
var map = L.map('map').setView([28.6139, 77.2090], 12);

// OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19
}).addTo(map);

// Static markers
var locations = [
    {name: "Location 1", coords: [28.6139, 77.2090]},
    {name: "Location 2", coords: [28.6200, 77.2100]},
    {name: "Hospital AIIMS", coords: [28.5672, 77.2100]}
];

locations.forEach(l => {
    L.marker(l.coords).addTo(map).bindPopup(`<b>${l.name}</b>`);
});
