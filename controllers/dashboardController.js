const Income = require("../models/Income");
const Expense = require("../models/Expense");

// Get all incomes for a user
const getUserIncomes = async(userId) => {
    return await Income.find({ user: userId });
};

// Get all expenses for a user
const getUserExpenses = async(userId) => {
    return await Expense.find({ user: userId });
};

// Calculate total income
const getTotalIncome = (incomes) => {
    return incomes.reduce((acc, item) => acc + item.amount, 0);
};

// Calculate total expense
const getTotalExpense = (expenses) => {
    return expenses.reduce((acc, item) => acc + item.amount, 0);
};

// Calculate balance
const getBalance = (totalIncome, totalExpense) => {
    return totalIncome - totalExpense;
};

// Combine incomes and expenses into a single array for table display
const getCombinedData = (incomes, expenses) => {
    // Optionally sort by date
    const combined = [...incomes, ...expenses].sort(
        (a, b) => new Date(b.date) - new Date(a.date)
    );
    return combined;
};

// Dashboard controller
const getDashboard = async(req, res) => {
    try {
        const userId = req.user._id;

        const incomes = await getUserIncomes(userId);
        const expenses = await getUserExpenses(userId);

        const totalIncome = getTotalIncome(incomes);
        const totalExpense = getTotalExpense(expenses);
        const balance = getBalance(totalIncome, totalExpense);
        const combinedData = getCombinedData(incomes, expenses);

        res.json({
            totalIncome,
            totalExpense,
            balance,
            combinedData,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to fetch dashboard data" });
    }
};

module.exports = {
    getDashboard,
    getUserIncomes,
    getUserExpenses,
    getTotalIncome,
    getTotalExpense,
    getBalance,
    getCombinedData,
};