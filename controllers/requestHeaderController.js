// 📁 controllers/requestHeaderController.js
// ---------------------------------------------------
// 📡 Request Header Controller - Handles CRUD + PATCH + HEAD + OPTIONS
// ---------------------------------------------------

const db = require("../config/db");

/**
 * 📤 Create a new request header
 * POST /api/request-headers
 */
exports.createRequestHeader = (req, res) => {
  const { request_id, header_key, header_value } = req.body;

  if (!request_id || !header_key || !header_value) {
    return res.status(400).json({ message: "❌ All fields are required." });
  }

  const query = `
    INSERT INTO Request_Headers (request_id, header_key, header_value)
    VALUES (?, ?, ?)
  `;

  db.query(query, [request_id, header_key, header_value], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    res.status(201).json({
      message: "✅ Request header created successfully!",
      header_id: result.insertId,
    });
  });
};

/**
 * 📜 Get all request headers
 * GET /api/request-headers
 */
exports.getAllRequestHeaders = (req, res) => {
  const query = `
    SELECT h.header_id, h.header_key, h.header_value, r.url, r.method
    FROM Request_Headers h
    JOIN Requests r ON h.request_id = r.request_id
    ORDER BY h.header_id DESC
  `;

  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};

/**
 * 📂 Get a single request header by ID
 * GET /api/request-headers/:id
 */
exports.getRequestHeaderById = (req, res) => {
  const { id } = req.params;

  db.query("SELECT * FROM Request_Headers WHERE header_id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    if (result.length === 0) {
      return res.status(404).json({ message: "❌ Request header not found." });
    }

    res.status(200).json(result[0]);
  });
};

/**
 * ✏️ Full update of a request header
 * PUT /api/request-headers/:id
 */
exports.updateRequestHeader = (req, res) => {
  const { id } = req.params;
  const { header_key, header_value } = req.body;

  if (!header_key || !header_value) {
    return res.status(400).json({ message: "❌ Both header_key and header_value are required." });
  }

  db.query(
    "UPDATE Request_Headers SET header_key = ?, header_value = ? WHERE header_id = ?",
    [header_key, header_value, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "❌ Request header not found." });
      }

      res.status(200).json({ message: "✅ Request header updated successfully!" });
    }
  );
};

/**
 * 🔧 Partial update - PATCH
 * PATCH /api/request-headers/:id
 */
exports.updateRequestHeaderPartial = (req, res) => {
  const { id } = req.params;
  const fields = req.body;

  if (Object.keys(fields).length === 0) {
    return res.status(400).json({ message: "❌ No fields provided for update." });
  }

  const setClause = Object.keys(fields).map((key) => `${key} = ?`).join(", ");
  const values = Object.values(fields);

  db.query(
    `UPDATE Request_Headers SET ${setClause} WHERE header_id = ?`,
    [...values, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "❌ Request header not found." });
      }

      res.status(200).json({ message: "✅ Request header partially updated successfully!" });
    }
  );
};

/**
 * 🗑️ Delete a request header
 * DELETE /api/request-headers/:id
 */
exports.deleteRequestHeader = (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM Request_Headers WHERE header_id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "❌ Request header not found." });
    }

    res.status(200).json({ message: "🗑️ Request header deleted successfully!" });
  });
};

/**
 * 📊 HEAD - Metadata (total request headers)
 * HEAD /api/request-headers
 */
exports.getRequestHeadersMetadata = (req, res) => {
  db.query("SELECT COUNT(*) AS total FROM Request_Headers", (err, result) => {
    if (err) return res.status(500).end();

    res.set("X-Total-Request-Headers", result[0].total);
    res.status(200).end();
  });
};

/**
 * ⚙️ OPTIONS - Allowed HTTP methods
 * OPTIONS /api/request-headers
 */
exports.getRequestHeadersOptions = (req, res) => {
  res.set("Allow", "GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS");
  res.status(200).end();
};
