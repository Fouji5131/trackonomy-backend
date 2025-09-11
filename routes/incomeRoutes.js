const express = require("express");
const {
    addIncome,
    getIncomes,
    updateIncome,
    deleteIncome,
} = require("../controllers/incomeController");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

// Protected routes
router.use(protect); // all routes below require authentication

router.post("/", addIncome); // Add new income
router.get("/", getIncomes); // Get all incomes for logged-in user
router.put("/:id", updateIncome); // Update income by ID
router.delete("/:id", deleteIncome); // Delete income by ID

module.exports = router;