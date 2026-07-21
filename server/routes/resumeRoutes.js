const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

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
// Upload Directory
// ==========================
const uploadDir = path.join(__dirname, "../uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, {
    recursive: true,
  });
}

// ==========================
// Multer Storage
// ==========================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

// ==========================
// Allow Only PDF
// ==========================
const fileFilter = (req, file, cb) => {
  if (file.mimetype === "application/pdf") {
    cb(null, true);
  } else {
    cb(new Error("Only PDF files are allowed"), false);
  }
};

// ==========================
// Multer Upload
// ==========================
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
router.get(
  "/history",
  protect,
  getResumeHistory
);

// Get Resume By ID
router.get(
  "/:id",
  protect,
  getResumeById
);

// Delete Resume
router.delete(
  "/:id",
  protect,
  deleteResume
);

// Match Resume With Job Description
router.post(
  "/match",
  protect,
  matchJobDescription
);

// Generate Cover Letter
router.post(
  "/cover-letter",
  protect,
  createCoverLetter
);

module.exports = router;