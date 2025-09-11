const mongoose = require("mongoose");

const incomeSchema = new mongoose.Schema({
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
    type: {
        type: String,
        enum: ["income"],
        default: "income",
    }, // Hardcoded as "income"
}, {
    timestamps: true, // automatically adds createdAt & updatedAt
});

const Income = mongoose.model("Income", incomeSchema);

module.exports = Income;