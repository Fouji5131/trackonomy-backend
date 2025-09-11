const express = require("express");
const {
    addExpense,
    getExpenses,
    updateExpense,
    deleteExpense,
} = require("../controllers/expenseController");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

// Protected routes
router.use(protect); // all routes below require authentication

router.post("/", addExpense); // Add new expense
router.get("/", getExpenses); // Get all expenses for logged-in user
router.put("/:id", updateExpense); // Update expense by ID
router.delete("/:id", deleteExpense); // Delete expense by ID

module.exports = router;