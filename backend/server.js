const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Import Routes
const studentRoutes = require("./routes/studentRoutes");

// API Routes
app.use("/api/students", studentRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("🚀 Student Grade Tracker Backend Running...");
});

// Start Server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});