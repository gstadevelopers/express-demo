// server.js
const express = require("express");
const app = express();
const port = process.env.PORT || 5000;

// Middleware for logging requests
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Basic route
app.get("/", (req, res) => {
  res.send("🚀 Hello from PM2 Demo App!");
});

// Another route
app.get("/status", (req, res) => {
  res.json({
    status: "running",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// Start server
app.listen(port, () => {
  console.log(`✅ Server started on http://localhost:${port}`);
});
