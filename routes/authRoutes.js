const express = require("express");
const {
    registerUser,
    loginUser,
    getProfile,
} = require("../controllers/authController");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

// Public routes
router.post("/signup", registerUser);
router.post("/login", loginUser);

// Protected route
// router.get("/profile", protect, getProfile);

module.exports = router;