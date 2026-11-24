
const users = [
    {
        UserID: 1,
        Username: "playerOne",
        Email: "player1@example.com"
    },
    {
        UserID: 2,
        Username: "playerTwo",
        Email: "player2@example.com"
    },
    {
        UserID: 3,
        Username: "playerThree",
        Email: "player3@example.com"
    }
];

// Function to retrieve all users
function getAllUsers() {
    return users;
}

module.exports = { getAllUsers };
