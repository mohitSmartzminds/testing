const express = require("express");
const { exec } = require("child_process");
const router = express.Router();

// RG-APP-020: Reflected Cross-Site Scripting (XSS) — unescaped query input in HTML (CWE-79)
router.get("/search", (req, res) => {
  const term = req.query.q || "";
  res.setHeader("Content-Type", "text/html");
  res.send(`<h1>Search results for: ${term}</h1>`);
});

// RG-APP-021: Missing CSRF Protection & Missing Input Validation on state-changing POST (CWE-352, CWE-20)
router.post("/account/email", (req, res) => {
  const newEmail = req.body?.email;
  const userToken = req.headers.authorization;
  // RG-QLT-005: Logging sensitive authentication token & PII to stdout (CWE-532)
  console.log("Updating email for token:", userToken, "newEmail:", newEmail);
  res.json({ updated: true, email: newEmail });
});

// RG-APP-022: OS Command Injection via child_process.exec with unsanitized input (CWE-78)
router.get("/tools/dns-check", (req, res) => {
  const host = String(req.query.host || "localhost");
  exec(`nslookup ${host}`, (err, stdout) => {
    if (err) {
      // RG-QLT-006: Returning raw error stack to caller (CWE-209)
      return res.status(500).json({ error: err.message, stack: err.stack });
    }
    return res.type("text/plain").send(stdout);
  });
});

// RG-APP-023: Missing Rate Limiting on OTP verification endpoint (CWE-307)
router.post("/auth/verify-otp", (req, res) => {
  const code = String(req.body?.otp || "");
  res.json({ verified: code === "000000" });
});

module.exports = router;
