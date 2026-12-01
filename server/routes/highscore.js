const express = require("express");
const Highscore = require("../models/highscore");

const router = express.Router();

// Create a new high score
router.post("/create", async (req, res) => {
    const { UserID, HighScoreValue, SurvivalTime } = req.body;

    if (
        !Number.isSafeInteger(UserID) ||
        UserID <= 0 ||
        !Number.isSafeInteger(HighScoreValue) ||
        HighScoreValue < 0 ||
        !Number.isSafeInteger(SurvivalTime) ||
        SurvivalTime < 0
    ) {
        return res.status(400).json({
            message: "Provide a valid UserID, HighScoreValue, and SurvivalTime."
        });
    }

    try {
        const newScore = await Highscore.createHighscore(
            UserID,
            HighScoreValue,
            SurvivalTime
        );

        return res.status(201).json(newScore);
    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "This user already has a high score."
            });
        }

        if (error.code === "ER_NO_REFERENCED_ROW_2") {
            return res.status(400).json({
                message: "This UserID does not exist."
            });
        }

        console.error("Create high score error:", error);

        return res.status(500).json({
            message: "Unable to create high score."
        });
    }
});

// Read a high score using its ID
router.get("/:id", async (req, res) => {
    const highscoreId = Number(req.params.id);

    if (
        !Number.isSafeInteger(highscoreId) ||
        highscoreId <= 0
    ) {
        return res.status(400).json({
            message: "Invalid high score ID."
        });
    }

    try {
        const score = await Highscore.getHighscoreById(
            highscoreId
        );

        if (!score) {
            return res.status(404).json({
                message: "High score not found."
            });
        }

        return res.json(score);
    } catch (error) {
        console.error("Read high score error:", error);

        return res.status(500).json({
            message: "Unable to retrieve high score."
        });
    }
});

module.exports = router;
