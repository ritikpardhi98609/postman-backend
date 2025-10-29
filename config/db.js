// 📁 config/db.js
// ---------------------------------------------------
// 🗄️ MySQL Database Connection - Using mysql2/promise
// ---------------------------------------------------

import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

let db;

try {
  // ✅ Create async connection using mysql2/promise
  db = await mysql.createConnection({
    host: process.env.DB_HOST || "127.0.0.1",      // Default localhost
    user: process.env.DB_USER || "root",           // MySQL username
    password: process.env.DB_PASSWORD || "",       // Keep secure in .env
    database: process.env.DB_NAME || "postman_db", // Database name
    port: process.env.DB_PORT || 3306,             // Default MySQL port
  });

  console.log("✅ Database connected successfully (using mysql2/promise)");
} catch (error) {
  console.error("❌ Failed to connect to MySQL:", error.message);
  process.exit(1); // Stop the app if DB connection fails
}

export default db;
