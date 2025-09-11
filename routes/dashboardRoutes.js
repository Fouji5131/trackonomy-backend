const express = require("express");
const { getDashboard } = require("../controllers/dashboardController");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

// Only logged-in users can access
router.get("/", protect, getDashboard);

module.exports = router;