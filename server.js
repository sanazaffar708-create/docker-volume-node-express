
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// Docker volume data directory
const DATA_DIR = "/app/data";
const DATA_FILE = path.join(DATA_DIR, "messages.json");

app.use(express.json());

// Create data directory if it does not exist
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Create initial data file
if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([]));
}

// Home route
app.get("/", (req, res) => {
    res.send(`
        <h1>Docker Volume Project</h1>
        <p>Node.js Express Application is Running!</p>
        <p>Docker Volume is being used to persist data.</p>
    `);
});

// Save message
app.post("/messages", (req, res) => {
    const messages = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));

    messages.push({
        message: req.body.message,
        createdAt: new Date().toISOString()
    });

    fs.writeFileSync(DATA_FILE, JSON.stringify(messages, null, 2));

    res.json({
        success: true,
        message: "Data saved successfully!",
        data: messages
    });
});

// Read messages
app.get("/messages", (req, res) => {
    const messages = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
    res.json(messages);
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
