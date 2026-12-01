const db = require("./db_connect");

// Find a high score by its HighscoreID
async function getHighscoreById(highscoreId) {
    const [rows] = await db.execute(
        `SELECT HighscoreID, HighScoreValue,
                SurvivalTime, DateAchieved, UserID
         FROM Highscore
         WHERE HighscoreID = ?`,
        [highscoreId]
    );

    return rows[0] || null;
}

// Create a new high score
async function createHighscore(userId, score, survivalTime) {
    const [result] = await db.execute(
        `INSERT INTO Highscore
         (UserID, HighScoreValue, SurvivalTime)
         VALUES (?, ?, ?)`,
        [userId, score, survivalTime]
    );

    return getHighscoreById(result.insertId);
}

module.exports = { getHighscoreById, createHighscore };
