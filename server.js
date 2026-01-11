// server.js
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

// Import routes (ES modules)
import authRoutes from "./db/auth.js";
import jobsRoutes from "./db/jobs.js";          // optional
import messagesRouter from "./routes/messages.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Parse JSON and form data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend
app.use(express.static(path.join(__dirname, "frontend")));

// Root route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend", "index.html"));
});

// API routes
app.use("/api/auth", authRoutes);      // register/login
app.use("/api/jobs", jobsRoutes);      // demo jobs API (optional)
app.use("/api/messages", messagesRouter); // messages API

// Simple status route for demo testing
app.get("/api/status", (req, res) => {
  res.json({ status: "ok", mode: "demo" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
