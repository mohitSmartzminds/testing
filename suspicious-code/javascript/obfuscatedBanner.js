// Harmless static-analysis fixture for obfuscated JS, base64 strings, and dynamic eval indicators.

// RG-MAL-001: Base64-encoded benign string ("RepoGuard static analysis fixture") + hex escapes
const _0x1a2b = ["\x52\x65\x70\x6f\x47\x75\x61\x72\x64", "\x66\x69\x78\x74\x75\x72\x65"];
const encodedBanner = "UmVwb0d1YXJkIHN0YXRpYyBhbmFseXNpcyBmaXh0dXJl";

function decodeBanner() {
  return Buffer.from(encodedBanner, "base64").toString("utf8");
}

// RG-MAL-002: Dynamic code execution using eval and Function constructor on harmless expression
function evaluateDisplayExpression(label) {
  const safeExpr = "1 + 1";
  const result = eval(safeExpr);
  const dynamicBuilder = new Function("name", "return 'Fixture: ' + name;");
  return `${dynamicBuilder(label)} (${result}) - ${_0x1a2b.join(" ")}`;
}

module.exports = { decodeBanner, evaluateDisplayExpression };
