
const express = require("express");
const User = require("../models/user");

const router = express.Router();

// GET request to retrieve all users
router.get("/getAllUsers", async (req, res) => {
    try {
        const users = await User.getAllUsers();

        res.json(users);
    } catch (err) {
        console.error("Unable to retrieve users:", err);

        res.status(500).json({
            message: "Unable to retrieve users."
        });
    }
});

module.exports = router;
