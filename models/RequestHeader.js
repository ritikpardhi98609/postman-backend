// 📁 models/RequestHeader.js

/**
 * 🧾 RequestHeader Model
 * This model stores custom headers associated with a specific API request.
 * Headers are key-value pairs that provide metadata about the request or control how it is processed.
 * 
 * Examples:
 *  - Authorization: Bearer <token>
 *  - Content-Type: application/json
 *  - Accept: application/xml
 * 
 * Table: Request_Headers
 * Columns:
 *  - header_id: Primary key (auto-increment)
 *  - request_id: Foreign key referencing Requests
 *  - header_key: Name of the header (e.g., Authorization, Content-Type)
 *  - header_value: Value of the header
 *  - created_at: Timestamp of when the header was added
 */

const db = require("../config/db");

// ✅ Create the Request_Headers table if it doesn't exist
const createRequestHeadersTable = () => {
  const query = `
    CREATE TABLE IF NOT EXISTS Request_Headers (
      header_id INT AUTO_INCREMENT PRIMARY KEY,
      request_id INT NOT NULL,
      header_key VARCHAR(150) NOT NULL,
      header_value TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (request_id) REFERENCES Requests(request_id) ON DELETE CASCADE,
      UNIQUE (request_id, header_key)
    )
  `;

  db.query(query, (err) => {
    if (err) {
      console.error("❌ Error creating Request_Headers table:", err);
    } else {
      console.log("✅ Request_Headers table is ready.");
    }
  });
};

// ✅ Call the function to ensure the table exists on startup
createRequestHeadersTable();

module.exports = {
  createRequestHeadersTable,
};
