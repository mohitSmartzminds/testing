const express = require("express");
const router = express.Router();

// RG-APP-009: Insecure Session Management — accepts session ID from query string (session fixation)
// and sets cookie without httpOnly, secure, or sameSite flags (CWE-384, CWE-614, CWE-1004).
router.post("/login", (req, res) => {
  const requestedSid = req.query.sid || `sess_${Date.now()}`;

  res.cookie("session_id", requestedSid, {
    httpOnly: false,
    secure: false,
    maxAge: 365 * 24 * 60 * 60 * 1000
  });

  res.json({
    authenticated: true,
    sessionId: requestedSid
  });
});

module.exports = router;
