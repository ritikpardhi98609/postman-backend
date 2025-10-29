// 📁 models/History.js

/**
 * 📜 History Model
 * This model stores the execution history of each API request.
 * Every time a request is executed, a new record is created in this table.
 * 
 * Table: Request_Execution (History)
 * Columns:
 *  - exec_id: Primary key (auto-increment)
 *  - request_id: Foreign key referencing Requests
 *  - user_id: Foreign key referencing Users
 *  - executed_at: Timestamp of when the request was executed
 *  - status_code: HTTP response status code (e.g., 200, 404)
 *  - response_time_ms: Response time in milliseconds
 */

const db = require("../config/db");

// ✅ Create the Request_Execution (History) table if it doesn't exist
const createHistoryTable = () => {
  const query = `
    CREATE TABLE IF NOT EXISTS Request_Execution (
      exec_id INT AUTO_INCREMENT PRIMARY KEY,
      request_id INT NOT NULL,
      user_id INT NOT NULL,
      executed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      status_code INT,
      response_time_ms INT,
      FOREIGN KEY (request_id) REFERENCES Requests(request_id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE
    )
  `;

  db.query(query, (err) => {
    if (err) {
      console.error("❌ Error creating Request_Execution table:", err);
    } else {
      console.log("✅ Request_Execution (History) table is ready.");
    }
  });
};

// ✅ Call the function to ensure the table exists on startup
createHistoryTable();

module.exports = {
  createHistoryTable,
};
