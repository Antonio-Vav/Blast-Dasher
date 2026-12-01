const express = require("express");
const User = require("../models/user");

const router = express.Router();

// Register a new user
router.post("/register", async (req, res) => {
    const { username, email, password } = req.body;

    if (
        typeof username !== "string" ||
        !username.trim() ||
        username.length > 50 ||
        typeof email !== "string" ||
        !email.trim() ||
        email.length > 255 ||
        typeof password !== "string" ||
        password.length < 8
    ) {
        return res.status(400).json({
            message: "Enter a username, email, and password of at least 8 characters."
        });
    }

    try {
        const newUser = await User.register(
            username.trim(),
            email.trim(),
            password
        );

        return res.status(201).json(newUser);
    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Username or email already exists."
            });
        }

        console.error("Registration error:", error);

        return res.status(500).json({
            message: "Unable to register user."
        });
    }
});

// Verify user login
router.post("/login", async (req, res) => {
    const { username, password } = req.body;

    if (
        typeof username !== "string" ||
        typeof password !== "string"
    ) {
        return res.status(400).json({
            message: "Username and password are required."
        });
    }

    try {
        const user = await User.login(
            username.trim(),
            password
        );

        if (!user) {
            return res.status(401).json({
                message: "Invalid username or password."
            });
        }

        return res.json({
            message: "Login successful.",
            user
        });
    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Unable to log in."
        });
    }
});

module.exports = router;

