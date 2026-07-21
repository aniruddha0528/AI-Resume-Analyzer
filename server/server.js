require("dotenv").config();

const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const resumeRoutes = require("./routes/resumeRoutes");
const protect = require("./middleware/authMiddleware");

console.log("PORT:", process.env.PORT);
console.log("GROQ KEY EXISTS:", !!process.env.GROQ_API_KEY);
console.log("MONGO URI EXISTS:", !!process.env.MONGO_URI);

// Connect MongoDB
connectDB();

const app = express();

// ==========================
// Ensure Uploads Folder Exists
// ==========================
const uploadDir = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, {
    recursive: true,
  });
}

// ==========================
// Middleware
// ==========================
app.use(
  cors({
    origin: true,
    credentials: true,
  })
);

app.use(express.json());

// ==========================
// Routes
// ==========================
app.use("/api/auth", authRoutes);
app.use("/api/resume", resumeRoutes);

// ==========================
// Home Route
// ==========================
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "AI Resume Analyzer Backend is Running 🚀",
  });
});

// ==========================
// Protected Test Route
// ==========================
app.get("/api/profile", protect, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome! This is a protected route.",
    user: req.user,
  });
});

// ==========================
// Error Handler
// ==========================
app.use((err, req, res, next) => {
  console.error("Server Error:", err);

  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// ==========================
// Start Server
// ==========================
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
});