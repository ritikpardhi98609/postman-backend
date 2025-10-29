// 📁 models/EnvironmentVariable.js

/**
 * 🔑 EnvironmentVariable Model
 * This model stores key-value pairs (variables) associated with a specific environment.
 * Each environment can have multiple variables — for example:
 *   - BASE_URL = "https://dev.api.example.com"
 *   - AUTH_TOKEN = "xyz123abc"
 * 
 * Table: Variables
 * Columns:
 *  - variable_id: Primary key (auto-increment)
 *  - environment_id: Foreign key referencing Environments
 *  - var_key: Variable name (e.g., BASE_URL, TOKEN)
 *  - var_value: Value associated with the variable
 */

const db = require("../config/db");

// ✅ Create the Variables table if it doesn't exist
const createEnvironmentVariableTable = () => {
  const query = `
    CREATE TABLE IF NOT EXISTS Variables (
      variable_id INT AUTO_INCREMENT PRIMARY KEY,
      environment_id INT NOT NULL,
      var_key VARCHAR(100) NOT NULL,
      var_value VARCHAR(255) NOT NULL,
      FOREIGN KEY (environment_id) REFERENCES Environments(environment_id) ON DELETE CASCADE,
      UNIQUE (environment_id, var_key)
    )
  `;

  db.query(query, (err) => {
    if (err) {
      console.error("❌ Error creating Variables table:", err);
    } else {
      console.log("✅ Variables table is ready.");
    }
  });
};

// ✅ Call the function to ensure the table exists on startup
createEnvironmentVariableTable();

module.exports = {
  createEnvironmentVariableTable,
};
