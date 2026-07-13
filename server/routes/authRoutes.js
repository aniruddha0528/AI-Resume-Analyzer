const express = require("express");
const { registerUser } = require("../controllers/authController");

const router = express.Router();

router.post("/register", (req, res, next) => {
    console.log("✅ Register route hit");
    next();
}, registerUser);

module.exports = router;