const express = require("express");
const multer = require("multer");
const path = require("path");

const protect = require("../middleware/authMiddleware");

const {
  uploadResume,
  getResumeHistory,
  getResumeById,
  deleteResume,
  matchJobDescription,
  createCoverLetter,
} = require("../controllers/resumeController");

const router = express.Router();

// ==========================
// Multer Storage
// ==========================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

// ==========================
// Allow only PDF
// ==========================
const fileFilter = (req, file, cb) => {
  if (file.mimetype === "application/pdf") {
    cb(null, true);
  } else {
    cb(new Error("Only PDF files are allowed"), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
});

// ==========================
// Routes
// ==========================

// Upload Resume
router.post(
  "/upload",
  protect,
  upload.single("resume"),
  uploadResume
);

// Resume History
router.get("/history", protect, getResumeHistory);

// Get Resume By ID
router.get("/:id", protect, getResumeById);

// Delete Resume
router.delete("/:id", protect, deleteResume);

// Match Resume With Job Description
router.post("/match", protect, matchJobDescription);

// Generate Cover Letter
router.post("/cover-letter", protect, createCoverLetter);

module.exports = router;