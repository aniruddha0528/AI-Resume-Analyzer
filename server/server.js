const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
console.log(authRoutes);

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.post("/test", (req, res) => {
    res.json({
        success: true,
        message: "POST route is working"
    });
});
// Test Route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "AI Resume Analyzer Backend is Running 🚀"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});