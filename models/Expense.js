const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({
    amount: {
        type: Number,
        required: [true, "Amount is required"],
    },
    date: {
        type: Date,
        required: [true, "Date is required"],
    },
    category: {
        type: String,
        required: [true, "Category is required"],
        trim: true,
    },
    description: {
        type: String,
        required: [true, "Description is required"],
        trim: true,
    },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: ["expense"], default: "expense" }, // Hardcoded as "income"
}, {
    timestamps: true, // automatically adds createdAt & updatedAt
});

const Expense = mongoose.model("Expense", expenseSchema);

module.exports = Expense;