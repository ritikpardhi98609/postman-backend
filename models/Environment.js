// 📁 models/Environment.js

/**
 * 🌱 Environment Model
 * This model represents a reusable set of variables and configurations
 * used across API requests — for example, Development, Testing, or Production environments.
 * 
 * Each environment belongs to a workspace and is created by a user.
 * 
 * Table: Environments
 * Columns:
 *  - environment_id: Primary key (auto-increment)
 *  - workspace_id: Foreign key referencing Workspaces
 *  - env_name: Name of the environment (e.g., "Dev Env", "Prod Env")
 *  - description: Optional details about this environment
 *  - created_by: User who created the environment
 *  - created_at: Timestamp when created
 */

const db = require("../config/db");

// ✅ Create the Environments table if it doesn't exist
const createEnvironmentTable = () => {
  const query = `
    CREATE TABLE IF NOT EXISTS Environments (
      environment_id INT AUTO_INCREMENT PRIMARY KEY,
      workspace_id INT NOT NULL,
      env_name VARCHAR(100) NOT NULL,
      description TEXT,
      created_by INT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (workspace_id) REFERENCES Workspaces(workspace_id) ON DELETE CASCADE,
      FOREIGN KEY (created_by) REFERENCES Users(user_id) ON DELETE CASCADE,
      UNIQUE (env_name, workspace_id)
    )
  `;

  db.query(query, (err) => {
    if (err) {
      console.error("❌ Error creating Environments table:", err);
    } else {
      console.log("✅ Environments table is ready.");
    }
  });
};

// ✅ Call the function when the model loads
createEnvironmentTable();

module.exports = {
  createEnvironmentTable,
};
