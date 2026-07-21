require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const resumeRoutes = require("./routes/resumeRoutes");
const protect = require("./middleware/authMiddleware");

console.log("PORT:", process.env.PORT);
console.log("GROQ KEY EXISTS:", !!process.env.GROQ_API_KEY);

connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/resume", resumeRoutes);

// Home Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "AI Resume Analyzer Backend is Running 🚀",
  });
});

// Protected Test Route
app.get("/api/profile", protect, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome! This is a protected route.",
    user: req.user,
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});