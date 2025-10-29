// 📁 models/Workspace.js

/**
 * 🗂️ Workspace Model
 * This model represents a workspace — a container that groups collections, environments,
 * and requests. Each workspace is created by a user and can be personal, team-based, or public.
 * 
 * Table: Workspaces
 * Columns:
 *  - workspace_id: Primary key (auto-increment)
 *  - workspace_name: Name of the workspace
 *  - description: Optional text describing the workspace
 *  - owner_id: Foreign key referencing Users (who created it)
 *  - created_at: Timestamp when the workspace was created
 */

const db = require("../config/db");

// ✅ Create the Workspaces table if it doesn't exist
const createWorkspacesTable = () => {
  const query = `
    CREATE TABLE IF NOT EXISTS Workspaces (
      workspace_id INT AUTO_INCREMENT PRIMARY KEY,
      workspace_name VARCHAR(100) NOT NULL UNIQUE,
      description TEXT,
      owner_id INT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (owner_id) REFERENCES Users(user_id) ON DELETE CASCADE
    )
  `;

  db.query(query, (err) => {
    if (err) {
      console.error("❌ Error creating Workspaces table:", err);
    } else {
      console.log("✅ Workspaces table is ready.");
    }
  });
};

// ✅ Call the function to ensure the table exists on startup
createWorkspacesTable();

module.exports = {
  createWorkspacesTable,
};
