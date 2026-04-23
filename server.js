const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname)); // Serve static files from root

// Database Setup
const db = new sqlite3.Database('./meetster.db', (err) => {
    if (err) {
        console.error('Error opening database', err);
    } else {
        console.log('Connected to the SQLite database.');
        
        // Create Users Table
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            city TEXT NOT NULL,
            travel_info TEXT,
            interests TEXT
        )`);

        // Create Communities Table
        db.run(`CREATE TABLE IF NOT EXISTS communities (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            community_name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            city TEXT NOT NULL,
            community_type TEXT
        )`);

        // Create Events Table
        db.run(`CREATE TABLE IF NOT EXISTS events (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            community_name TEXT NOT NULL,
            title TEXT NOT NULL,
            date TEXT NOT NULL,
            time TEXT NOT NULL,
            location TEXT NOT NULL,
            city TEXT NOT NULL,
            link TEXT
        )`);
        
        // Ensure a dummy community exists for presentation
        db.run(`INSERT OR IGNORE INTO communities (id, community_name, email, password, city, community_type) 
                VALUES (1, 'Test Community', 'admin@community.com', 'password', 'Bangalore', 'Tech')`);
    }
});

// --- API Endpoints ---

// 1. User Auth
app.post('/api/auth/user/signup', (req, res) => {
    const { name, email, password, city, travel_info, interests } = req.body;
    db.run(
        `INSERT INTO users (name, email, password, city, travel_info, interests) VALUES (?, ?, ?, ?, ?, ?)`,
        [name, email, password, city, travel_info, interests],
        function(err) {
            if (err) return res.status(400).json({ error: err.message });
            res.json({ id: this.lastID, message: "User registered successfully!" });
        }
    );
});

app.post('/api/auth/user/login', (req, res) => {
    const { email, password } = req.body;
    db.get(`SELECT * FROM users WHERE email = ? AND password = ?`, [email, password], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!row) return res.status(401).json({ error: "Invalid credentials" });
        res.json({ user: row, message: "Login successful!" });
    });
});

// 2. Community Auth
app.post('/api/auth/community/signup', (req, res) => {
    const { community_name, email, password, city, community_type } = req.body;
    db.run(
        `INSERT INTO communities (community_name, email, password, city, community_type) VALUES (?, ?, ?, ?, ?)`,
        [community_name, email, password, city, community_type],
        function(err) {
            if (err) return res.status(400).json({ error: err.message });
            res.json({ id: this.lastID, message: "Community registered successfully!" });
        }
    );
});

app.post('/api/auth/community/login', (req, res) => {
    const { email, password } = req.body;
    db.get(`SELECT * FROM communities WHERE email = ? AND password = ?`, [email, password], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!row) return res.status(401).json({ error: "Invalid credentials" });
        res.json({ community: row, message: "Login successful!" });
    });
});

// 3. Dashboard Data (Fetch users in the same city as the community)
app.get('/api/community/members', (req, res) => {
    const city = req.query.city;
    const query = city ? `SELECT id, name, city, travel_info, interests FROM users WHERE city = ?` : `SELECT id, name, city, travel_info, interests FROM users`;
    
    db.all(query, city ? [city] : [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ members: rows });
    });
});

// 4. Events
app.post('/api/events', (req, res) => {
    const { community_name, title, date, time, location, city, link } = req.body;
    db.run(
        `INSERT INTO events (community_name, title, date, time, location, city, link) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [community_name, title, date, time, location, city, link || 'contact.html'],
        function(err) {
            if (err) return res.status(400).json({ error: err.message });
            res.json({ id: this.lastID, message: "Event created successfully!" });
        }
    );
});

app.get('/api/events', (req, res) => {
    const city = req.query.city;
    const query = city ? `SELECT * FROM events WHERE city = ? ORDER BY id DESC` : `SELECT * FROM events ORDER BY id DESC`;
    
    db.all(query, city ? [city] : [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ events: rows });
    });
});

// Start Server
app.listen(port, () => {
    console.log(\`Meetster backend running at http://localhost:\${port}\`);
});
