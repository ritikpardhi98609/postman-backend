// 📁 models/User.js

/**
 * 👤 User Model
 * This model stores user information such as username, email, and password.
 * Each user can own workspaces, create collections, send requests, and more.
 * 
 * Table: Users
 * Columns:
 *  - user_id: Primary key (auto-increment)
 *  - username: Unique name chosen by the user
 *  - email: Unique email address for login and notifications
 *  - password_hash: Encrypted password (never store plain text)
 *  - created_at: Timestamp of when the user account was created
 */

const db = require("../config/db");

// ✅ Create the Users table if it doesn't exist
const createUsersTable = () => {
  const query = `
    CREATE TABLE IF NOT EXISTS Users (
      user_id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(100) NOT NULL UNIQUE,
      email VARCHAR(150) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `;

  db.query(query, (err) => {
    if (err) {
      console.error("❌ Error creating Users table:", err);
    } else {
      console.log("✅ Users table is ready.");
    }
  });
};

// ✅ Call the function to ensure the table is created on startup
createUsersTable();

module.exports = {
  createUsersTable,
};
