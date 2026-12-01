
const db = require("./db_connect");
const bcrypt = require("bcryptjs");

// Register a new user
async function register(username, email, password) {
    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await db.execute(
        "INSERT INTO `USER` (Username, Email, `Password`) VALUES (?, ?, ?)",
        [username, email, hashedPassword]
    );

    return {
        UserID: result.insertId,
        Username: username,
        Email: email
    };
}

// Verify a user's login information
async function login(username, password) {
    const [rows] = await db.execute(
        "SELECT UserID, Username, Email, `Password` FROM `USER` WHERE Username = ?",
        [username]
    );

    if (rows.length === 0) {
        return null;
    }

    const user = rows[0];

    const passwordMatches = await bcrypt.compare(
        password,
        user.Password
    );

    if (!passwordMatches) {
        return null;
    }

    return {
        UserID: user.UserID,
        Username: user.Username,
        Email: user.Email
    };
}

module.exports = { register, login };

