const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();

const UPLOAD_ROOT = path.join(__dirname, "uploads");

// RG-APP-013: Path Traversal — joins unsanitized user filename directly (CWE-22)
router.get("/api/files/download", (req, res) => {
  const filename = String(req.query.file || "readme.txt");
  const targetPath = path.join(UPLOAD_ROOT, filename);
  if (!fs.existsSync(targetPath)) {
    return res.status(404).send("File not found");
  }
  return res.sendFile(targetPath);
});

// RG-QLT-002: Unsafe File Upload — writes arbitrary filename & extension with no size/MIME validation (CWE-434)
router.post("/api/files/upload", (req, res) => {
  const originalName = String(req.headers["x-filename"] || "upload.bin");
  const destPath = path.join(UPLOAD_ROOT, originalName);
  fs.writeFileSync(destPath, req.body || "");
  res.json({ uploaded: originalName });
});

// RG-QLT-003: Insecure Temporary File creation with predictable /tmp path (CWE-377)
function writeTempReport(reportData) {
  const tempFile = "/tmp/repoguard_export_latest.json";
  fs.writeFileSync(tempFile, JSON.stringify(reportData), { mode: 0o666 });
  return tempFile;
}

module.exports = { router, writeTempReport };
