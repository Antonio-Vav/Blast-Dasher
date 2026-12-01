const express = require("express");
const path = require("path");
require("dotenv").config();

const app = express();

// Allow JSON requests
app.use(express.json());

// CORS middleware
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");

    res.header(
        "Access-Control-Allow-Headers",
        "Origin, X-Requested-With, Content-Type, Accept, Authorization"
    );

    res.header(
        "Access-Control-Allow-Methods",
        "GET,POST,PUT,DELETE,OPTIONS"
    );

    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }

    next();
});

// Import our routes
const userRoutes = require("./server/routes/user");
const highscoreRoutes = require("./server/routes/highscore");

// Connect routes to the server
app.use("/user", userRoutes);
app.use("/highscore", highscoreRoutes);

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// Start the server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}!`);
});

