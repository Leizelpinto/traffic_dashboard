const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const path = require('path');
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Serve frontend (dashboard folder)
app.use(express.static(path.join(__dirname, '../dashboard')));

// DATABASE
const dbPath = path.join(__dirname, "..", "data", "ambulance_data.db");
const db = new sqlite3.Database(dbPath);

// ------------ ROUTES ------------

// Active vehicles count
app.get("/api/vehicles/count", (req, res) => {
    db.get("SELECT COUNT(*) AS count FROM active_duty", (err, row) => {
        if (err) return res.json({ error: err });
        res.json(row);
    });
});

// Active vehicles list
app.get("/api/vehicles", (req, res) => {
    db.all("SELECT * FROM active_duty ORDER BY id DESC", [], (err, rows) => {
        if (err) return res.json({ error: err });
        res.json(rows);
    });
});

// Trips per day
app.get("/api/trips/daily", (req, res) => {
    const query = `
        SELECT DATE(start_time) AS date, COUNT(*) AS count
        FROM trips
        GROUP BY DATE(start_time)
        ORDER BY date ASC;
    `;
    db.all(query, [], (err, rows) => {
        if (err) return res.json({ error: err });
        res.json(rows);
    });
});

// All trips
app.get("/api/trips", (req, res) => {
    db.all("SELECT * FROM trips ORDER BY start_time DESC", [], (err, rows) => {
        if (err) return res.json({ error: err });
        res.json(rows);
    });
});

// Serve index.html for root path
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../dashboard/index.html'));
});

// Start server
app.listen(3001, () => {
    console.log("Backend + frontend running at http://localhost:3001");
});
