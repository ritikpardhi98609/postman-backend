// 📁 models/Request.js

/**
 * 🌐 Request Model
 * This model stores information about each API request created in the system.
 * Each request belongs to a collection and is created by a user.
 * 
 * Table: Requests
 * Columns:
 *  - request_id: Primary key (auto-increment)
 *  - collection_id: Foreign key referencing Collections
 *  - user_id: Foreign key referencing Users
 *  - method: HTTP method (GET, POST, PUT, DELETE, PATCH, OPTIONS)
 *  - url: Endpoint URL of the request
 *  - body: Request payload (optional)
 *  - created_at: Timestamp when the request was created
 */

const db = require("../config/db");

// ✅ Create the Requests table if it doesn't exist
const createRequestTable = () => {
  const query = `
    CREATE TABLE IF NOT EXISTS Requests (
      request_id INT AUTO_INCREMENT PRIMARY KEY,
      collection_id INT NOT NULL,
      user_id INT NOT NULL,
      method ENUM('GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS') NOT NULL,
      url VARCHAR(255) NOT NULL,
      body TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (collection_id) REFERENCES Collections(collection_id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE
    )
  `;

  db.query(query, (err) => {
    if (err) {
      console.error("❌ Error creating Requests table:", err);
    } else {
      console.log("✅ Requests table is ready.");
    }
  });
};

// ✅ Call this function to ensure the table exists on startup
createRequestTable();

module.exports = {
  createRequestTable,
};
