// 📁 controllers/requestBodyController.js
// ---------------------------------------------------
// 📦 Request Body Controller - Handles CRUD + HEAD + OPTIONS
// ---------------------------------------------------

const db = require("../config/db");

/**
 * 📤 Create a new request body
 * POST /api/request-bodies
 */
exports.createRequestBody = (req, res) => {
  const { request_id, content_type, body_content } = req.body;

  if (!request_id || !content_type || !body_content) {
    return res.status(400).json({ message: "❌ All fields are required." });
  }

  const query = `
    INSERT INTO Request_Bodies (request_id, content_type, body_content)
    VALUES (?, ?, ?)
  `;

  db.query(query, [request_id, content_type, body_content], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    res.status(201).json({
      message: "✅ Request body created successfully!",
      body_id: result.insertId,
    });
  });
};

/**
 * 📜 Get all request bodies
 * GET /api/request-bodies
 */
exports.getAllRequestBodies = (req, res) => {
  db.query("SELECT * FROM Request_Bodies ORDER BY created_at DESC", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};

/**
 * 📂 Get a specific request body by ID
 * GET /api/request-bodies/:id
 */
exports.getRequestBodyById = (req, res) => {
  const { id } = req.params;

  db.query("SELECT * FROM Request_Bodies WHERE body_id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    if (result.length === 0) {
      return res.status(404).json({ message: "❌ Request body not found." });
    }

    res.status(200).json(result[0]);
  });
};

/**
 * ✏️ Full update of a request body
 * PUT /api/request-bodies/:id
 */
exports.updateRequestBody = (req, res) => {
  const { id } = req.params;
  const { content_type, body_content } = req.body;

  if (!content_type || !body_content) {
    return res.status(400).json({ message: "❌ Content type and body content are required." });
  }

  db.query(
    "UPDATE Request_Bodies SET content_type = ?, body_content = ? WHERE body_id = ?",
    [content_type, body_content, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "❌ Request body not found." });
      }

      res.status(200).json({ message: "✅ Request body updated successfully!" });
    }
  );
};

/**
 * 🔧 Partial update of a request body
 * PATCH /api/request-bodies/:id
 */
exports.updateRequestBodyPartial = (req, res) => {
  const { id } = req.params;
  const fields = req.body;

  if (Object.keys(fields).length === 0) {
    return res.status(400).json({ message: "❌ No fields provided for update." });
  }

  const setClause = Object.keys(fields).map((key) => `${key} = ?`).join(", ");
  const values = Object.values(fields);

  db.query(
    `UPDATE Request_Bodies SET ${setClause} WHERE body_id = ?`,
    [...values, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "❌ Request body not found." });
      }

      res.status(200).json({ message: "✅ Request body partially updated!" });
    }
  );
};

/**
 * 🗑️ Delete a request body
 * DELETE /api/request-bodies/:id
 */
exports.deleteRequestBody = (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM Request_Bodies WHERE body_id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "❌ Request body not found." });
    }

    res.status(200).json({ message: "🗑️ Request body deleted successfully!" });
  });
};

/**
 * 📊 HEAD - Metadata (total request bodies)
 * HEAD /api/request-bodies
 */
exports.getRequestBodiesMetadata = (req, res) => {
  db.query("SELECT COUNT(*) AS total FROM Request_Bodies", (err, result) => {
    if (err) return res.status(500).end();

    res.set("X-Total-Request-Bodies", result[0].total);
    res.status(200).end();
  });
};

/**
 * ⚙️ OPTIONS - Allowed methods
 * OPTIONS /api/request-bodies
 */
exports.getRequestBodiesOptions = (req, res) => {
  res.set("Allow", "GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS");
  res.status(200).end();
};
