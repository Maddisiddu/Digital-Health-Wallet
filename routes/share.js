const express = require("express");
const db = require("../db");
const auth = require("../middleware/auth");

const router = express.Router();

/**
 * Share a report with another user (read-only)
 * Body: { report_id, shared_with_email }
 */
router.post("/", auth, (req, res) => {
  const { report_id, shared_with_email } = req.body;

  // Find user with whom report is shared
  db.get(
    "SELECT id FROM users WHERE email = ?",
    [shared_with_email],
    (err, user) => {
      if (err || !user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Insert sharing record
      db.run(
        "INSERT INTO shared_reports(report_id, shared_with) VALUES (?, ?)",
        [report_id, user.id],
        err => {
          if (err) return res.status(500).json(err);

          res.json({ message: "Report shared successfully" });
        }
      );
    }
  );
});

/**
 * Get reports shared with logged-in user
 */
router.get("/", auth, (req, res) => {
  db.all(
    `SELECT r.id, r.report_type, r.report_date, r.file_path
     FROM reports r
     JOIN shared_reports s ON r.id = s.report_id
     WHERE s.shared_with = ?`,
    [req.user.id],
    (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows);
    }
  );
});

module.exports = router;
