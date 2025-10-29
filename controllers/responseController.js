// 📁 controllers/responseController.js
// ---------------------------------------------------
// 📡 Response Controller - Handles CRUD + HEAD + OPTIONS (ES6 Version)
// ---------------------------------------------------

import db from "../config/db.js";

/**
 * 📤 Create a new response record
 * Method: POST
 * Endpoint: /api/responses
 */
export const createResponse = async (req, res) => {
  try {
    const { request_id, status_code, response_body, response_headers } = req.body;

    if (!request_id || !status_code) {
      return res.status(400).json({ message: "❌ request_id and status_code are required." });
    }

    const query = `
      INSERT INTO Responses (request_id, status_code, response_body, response_headers)
      VALUES (?, ?, ?, ?)
    `;

    db.query(query, [request_id, status_code, response_body || null, response_headers || null], (err, result) => {
      if (err) throw err;
      res.status(201).json({
        message: "✅ Response saved successfully!",
        response_id: result.insertId,
      });
    });
  } catch (error) {
    console.error("🔥 Error creating response:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

/**
 * 📜 Get all responses
 * Method: GET
 * Endpoint: /api/responses
 */
export const getAllResponses = async (req, res) => {
  try {
    const query = `
      SELECT r.response_id, r.status_code, r.response_body, r.response_headers, r.created_at,
             req.method, req.url
      FROM Responses r
      JOIN Requests req ON r.request_id = req.request_id
      ORDER BY r.created_at DESC
    `;

    db.query(query, (err, results) => {
      if (err) throw err;
      res.status(200).json(results);
    });
  } catch (error) {
    console.error("🔥 Error fetching responses:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

/**
 * 📂 Get a single response by ID
 * Method: GET
 * Endpoint: /api/responses/:id
 */
export const getResponseById = async (req, res) => {
  try {
    const { id } = req.params;

    db.query("SELECT * FROM Responses WHERE response_id = ?", [id], (err, result) => {
      if (err) throw err;

      if (result.length === 0) {
        return res.status(404).json({ message: "❌ Response not found" });
      }

      res.status(200).json(result[0]);
    });
  } catch (error) {
    console.error("🔥 Error fetching response:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

/**
 * ✏️ Full update a response
 * Method: PUT
 * Endpoint: /api/responses/:id
 */
export const updateResponse = async (req, res) => {
  try {
    const { id } = req.params;
    const { status_code, response_body, response_headers } = req.body;

    if (!status_code && !response_body && !response_headers) {
      return res.status(400).json({ message: "❌ At least one field is required to update." });
    }

    const query = `
      UPDATE Responses 
      SET status_code = ?, response_body = ?, response_headers = ? 
      WHERE response_id = ?
    `;

    db.query(query, [status_code, response_body, response_headers, id], (err, result) => {
      if (err) throw err;

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "❌ Response not found" });
      }

      res.status(200).json({ message: "✅ Response updated successfully!" });
    });
  } catch (error) {
    console.error("🔥 Error updating response:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

/**
 * 🗑️ Delete a response
 * Method: DELETE
 * Endpoint: /api/responses/:id
 */
export const deleteResponse = async (req, res) => {
  try {
    const { id } = req.params;

    db.query("DELETE FROM Responses WHERE response_id = ?", [id], (err, result) => {
      if (err) throw err;

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "❌ Response not found" });
      }

      res.status(200).json({ message: "🗑️ Response deleted successfully!" });
    });
  } catch (error) {
    console.error("🔥 Error deleting response:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

/**
 * 📊 HEAD - Get total number of responses
 * Method: HEAD
 * Endpoint: /api/responses
 */
export const getResponsesMetadata = async (req, res) => {
  try {
    db.query("SELECT COUNT(*) AS total FROM Responses", (err, result) => {
      if (err) throw err;
      res.set("X-Total-Responses", result[0].total);
      res.status(200).end();
    });
  } catch (error) {
    console.error("🔥 Error fetching metadata:", error);
    res.status(500).end();
  }
};

/**
 * ⚙️ OPTIONS - Return allowed HTTP methods
 * Method: OPTIONS
 * Endpoint: /api/responses
 */
export const getResponsesOptions = async (req, res) => {
  try {
    res.set("Allow", "GET, POST, PUT, DELETE, HEAD, OPTIONS");
    res.status(200).end();
  } catch (error) {
    console.error("🔥 Error in OPTIONS:", error);
    res.status(500).end();
  }
};
