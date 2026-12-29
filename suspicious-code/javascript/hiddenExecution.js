const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

// Harmless static-analysis fixture for child_process, unsafe shell construction, and unexpected file write.
function runMockDiagnostic(flag) {
  // RG-MAL-005: Unsafe shell command construction passed to child_process.execSync
  const cmd = `echo RepoGuard-diagnostic-${String(flag)}`;
  const shouldExecute = false;
  if (shouldExecute) {
    return execSync(cmd, { encoding: "utf8" });
  }
  return cmd;
}

// RG-MAL-006: Hidden / unexpected startup file modification pattern (guarded dry-run only)
function writeHiddenStartupMarker(dryRun = true) {
  const target = path.join("/tmp", ".repoguard-startup-marker.txt");
  if (!dryRun) {
    fs.writeFileSync(target, "harmless-marker\n", "utf8");
  }
  return target;
}

module.exports = { runMockDiagnostic, writeHiddenStartupMarker };
