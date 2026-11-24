
const express = require("express");
const path = require("path");
require("dotenv").config();

const app = express();

// Allow the server to receive JSON data
app.use(express.json());

// Allow HTTP requests from the frontend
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

// Import User routes
const userRoutes = require("./server/routes/user");

// Connect User routes to the server
app.use("/user", userRoutes);

app.use(express.static(path.join(__dirname, "public")));

// Start the server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}!`);
});
