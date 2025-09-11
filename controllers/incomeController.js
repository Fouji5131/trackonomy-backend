const Income = require("../models/Income");

// Create new income
const addIncome = async(req, res) => {
    try {
        const { amount, date, category, description } = req.body;

        const income = await Income.create({
            amount,
            date,
            category,
            description,
            user: req.user._id, // link logged-in user
        });

        res.status(201).json(income);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all incomes for logged-in user
const getIncomes = async(req, res) => {
    try {
        const incomes = await Income.find({ user: req.user._id }).sort({
            date: -1,
        });
        res.status(200).json(incomes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update income by ID
const updateIncome = async(req, res) => {
    try {
        const income = await Income.findOneAndUpdate({ _id: req.params.id, user: req.user._id },
            req.body, { new: true }
        );

        if (!income) return res.status(404).json({ message: "Income not found" });

        res.status(200).json(income);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete income by ID
const deleteIncome = async(req, res) => {
    try {
        const income = await Income.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id,
        });

        if (!income) return res.status(404).json({ message: "Income not found" });

        res.status(200).json({ message: "Income deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    addIncome,
    getIncomes,
    updateIncome,
    deleteIncome,
};