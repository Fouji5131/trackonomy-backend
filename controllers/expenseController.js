const Expense = require("../models/Expense");

// Create new expense
const addExpense = async(req, res) => {
    try {
        const { amount, date, category, description } = req.body;

        const expense = await Expense.create({
            amount,
            date,
            category,
            description,
            user: req.user._id, // link logged-in user
        });

        res.status(201).json(expense);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all expenses for logged-in user
const getExpenses = async(req, res) => {
    try {
        const expenses = await Expense.find({ user: req.user._id }).sort({
            date: -1,
        });
        res.status(200).json(expenses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update expense by ID
const updateExpense = async(req, res) => {
    try {
        const expense = await Expense.findOneAndUpdate({ _id: req.params.id, user: req.user._id },
            req.body, { new: true }
        );

        if (!expense) return res.status(404).json({ message: "Expense not found" });

        res.status(200).json(expense);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete expense by ID
const deleteExpense = async(req, res) => {
    try {
        const expense = await Expense.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id,
        });

        if (!expense) return res.status(404).json({ message: "Expense not found" });

        res.status(200).json({ message: "Expense deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    addExpense,
    getExpenses,
    updateExpense,
    deleteExpense,
};