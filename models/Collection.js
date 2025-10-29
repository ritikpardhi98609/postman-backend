// 📁 models/Collection.js

/**
 * 🗂️ Collection Model
 * This model represents a group of API requests stored together inside a workspace.
 * Each collection belongs to a specific workspace and is created by a user.
 * 
 * Table: Collections
 * Columns:
 *  - collection_id: Primary key (auto-increment)
 *  - collection_name: Name of the collection (e.g., "User API", "Payment API")
 *  - workspace_id: Foreign key referencing Workspaces table
 *  - owner_id: Foreign key referencing Users table (who created it)
 *  - description: Optional text to describe the purpose of this collection
 *  - created_at: Timestamp when the collection was created
 */

const db = require("../config/db");

// ✅ Create the Collections table if it doesn't exist
const createCollectionTable = () => {
  const query = `
    CREATE TABLE IF NOT EXISTS Collections (
      collection_id INT AUTO_INCREMENT PRIMARY KEY,
      collection_name VARCHAR(100) NOT NULL,
      workspace_id INT NOT NULL,
      owner_id INT NOT NULL,
      description TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (workspace_id) REFERENCES Workspaces(workspace_id) ON DELETE CASCADE,
      FOREIGN KEY (owner_id) REFERENCES Users(user_id) ON DELETE CASCADE,
      UNIQUE (collection_name, workspace_id)
    )
  `;

  db.query(query, (err) => {
    if (err) {
      console.error("❌ Error creating Collections table:", err);
    } else {
      console.log("✅ Collections table is ready.");
    }
  });
};

// Call the function to ensure table exists when model is loaded
createCollectionTable();

module.exports = {
  createCollectionTable,
};
