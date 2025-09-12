// controllers/userController.js
const User = require("../models/User");

const getUserName = async(req, res) => {
    try {
        // if you use auth middleware like protect, req.user will have the id
        // instead of: const userId = req.user ? .id;
        const userId = req.user && req.user.id ? req.user.id : null;

        if (!userId) {
            return res.status(400).json({ message: "User ID missing" });
        }

        const user = await User.findById(userId).select("name");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({ name: user.name });
    } catch (error) {
        console.error("Error fetching user name:", error);
        res.status(500).json({ message: "Server error" });
    }
};

module.exports = { getUserName };