// 📁 app.js
// ---------------------------------------------------
// 🌐 Main Express Application Setup (ES6 + try/catch)
// ---------------------------------------------------

import dotenv from "dotenv";
dotenv.config(); // Load environment variables

import express from "express";
import bodyParser from "body-parser";
import cors from "cors";

// 📊 Swagger
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger.js";


// 🗄️ Database
import db from "./config/db.js";

// 📁 Routes
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import workspaceRoutes from "./routes/workspaceRoutes.js";
import collectionRoutes from "./routes/collectionRoutes.js";
import runRoutes from "./routes/runRoutes.js";
import historyRoutes from "./routes/historyRoutes.js";
import requestRoutes from "./routes/requestRoutes.js";
// ✅ Initialize Express App
const app = express();

// ---------------------------------------------------
// 🛠️ Middleware
// ---------------------------------------------------
app.use(
  cors({
    origin: "http://localhost:5173", // if using Vite
    // or "http://localhost:3000" if using CRA
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true, // if you need cookies or auth headers
  })
);
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ---------------------------------------------------
// ✅ Database Connection Test (with try/catch)
// ---------------------------------------------------
try {
  db.connect((err) => {
    if (err) {
      console.error("❌ Database connection failed:", err.message);
    } else {
      console.log("✅ Database connected successfully.");
    }
  });
} catch (err) {
  console.error("🔥 Database connection error:", err);
}

// ---------------------------------------------------
// 📚 Swagger Documentation Route (with error handling)
// ---------------------------------------------------
try {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  console.log("✅ Swagger Docs available at /api-docs");
} catch (err) {
  console.error("🔥 Swagger setup failed:", err.message);
}

// ---------------------------------------------------
// 🚏 Register Routes with Base URL (with try/catch)
// ---------------------------------------------------
try {
  app.use("/api/auth", authRoutes);
  app.use("/api/users", userRoutes);
  app.use("/api/workspaces", workspaceRoutes);
  app.use("/api/collections", collectionRoutes);
  app.use("/api/run", runRoutes);
  app.use("/api/history", historyRoutes);
  app.use("/api/requests", requestRoutes);
} catch (err) {
  console.error("🔥 Error registering routes:", err.message);
}

// ---------------------------------------------------
// 🏠 Default Route (API Health Check)
// ---------------------------------------------------
app.get("/", (req, res) => {
  try {
    res.json({
      message: "🚀 Welcome to POSTMAN_CLONE_API",
      docs: `${process.env.BASE_URL || "http://localhost:" + process.env.PORT}/api-docs`,
    });
  } catch (err) {
    console.error("🔥 Health check route error:", err.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// ---------------------------------------------------
// ❌ 404 Route Handler
// ---------------------------------------------------
app.use((req, res) => {
  res.status(404).json({
    error: "❌ API route not found",
  });
});

// ---------------------------------------------------
// 🐛 Global Error Handler
// ---------------------------------------------------
app.use((err, req, res, next) => {
  console.error("🔥 Global Error:", err.stack);
  res.status(500).json({ error: "Internal Server Error" });
});

// ---------------------------------------------------
// 📤 Export the app (ES6 style)
// ---------------------------------------------------
export default app;
