const fs = require("fs");
const os = require("os");
const path = require("path");

const SAFE_ROOT = path.resolve(__dirname, "public-assets");

/**
 * Clean baseline JavaScript file service for false-positive testing.
 */
function resolveSafeAssetPath(requestedName) {
  if (typeof requestedName !== "string" || requestedName.length === 0) {
    throw new Error("Invalid file name");
  }
  const resolved = path.resolve(SAFE_ROOT, path.basename(requestedName));
  if (!resolved.startsWith(SAFE_ROOT + path.sep)) {
    throw new Error("Path outside allowed root");
  }
  return resolved;
}

function createIsolatedTempDir(prefix = "repoguard-safe-") {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

module.exports = { resolveSafeAssetPath, createIsolatedTempDir };
