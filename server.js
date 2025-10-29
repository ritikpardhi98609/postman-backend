// 📁 server.js
// ---------------------------------------------------
// 🚀 Entry Point for POSTMAN_CLONE_API (ES6 + try/catch)
// ---------------------------------------------------

import dotenv from "dotenv";
dotenv.config(); // Load environment variables

import app from "./app.js"; // Import the main Express app

// 🌐 Define the port
const PORT = process.env.PORT || 3000;

// ✅ Start the server (with error handling)
try {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📘 Swagger Docs → http://localhost:${PORT}/api-docs`);
  });
} catch (error) {
  console.error("🔥 Failed to start the server:", error.message);
  process.exit(1); // Exit the process if server fails
}
