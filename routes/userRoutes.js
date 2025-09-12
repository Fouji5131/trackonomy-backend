const express = require("express");
const { getUserName } = require("../controllers/userController");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

// Protected routes
router.use(protect); // all routes below require authentication

router.get("/name", getUserName);

module.exports = router;