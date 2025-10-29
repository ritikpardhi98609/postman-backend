// 📁 models/RequestBody.js

/**
 * 📦 RequestBody Model
 * This model stores the payload content of an API request separately.
 * It supports different content types like JSON, XML, or form data.
 *
 * Table: Request_Bodies
 * Columns:
 *  - body_id: Primary key (auto-increment)
 *  - request_id: Foreign key referencing Requests
 *  - content_type: Type of body content (e.g., application/json)
 *  - body_content: Actual body payload (JSON, XML, etc.)
 *  - created_at: Timestamp when the body was added
 */

const db = require("../config/db");

// ✅ Create the Request_Bodies table if it doesn't exist
const createRequestBodyTable = () => {
  const query = `
    CREATE TABLE IF NOT EXISTS Request_Bodies (
      body_id INT AUTO_INCREMENT PRIMARY KEY,
      request_id INT NOT NULL,
      content_type VARCHAR(100) NOT NULL,
      body_content TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (request_id) REFERENCES Requests(request_id) ON DELETE CASCADE
    )
  `;

  db.query(query, (err) => {
    if (err) {
      console.error("❌ Error creating Request_Bodies table:", err);
    } else {
      console.log("✅ Request_Bodies table is ready.");
    }
  });
};

// ✅ Call the function to ensure the table exists at startup
createRequestBodyTable();

module.exports = {
  createRequestBodyTable,
};
