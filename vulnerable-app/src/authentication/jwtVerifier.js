const jwt = require("jsonwebtoken");

// RG-APP-034: Insecure JWT verification — decodes token without verifying signature and allows 'none' (CWE-347)
function parseBearerTokenUnsafe(authHeader) {
  const token = String(authHeader || "").replace(/^Bearer\s+/i, "");
  return jwt.decode(token);
}

function verifyTokenWithNoneAllowed(token, publicKey) {
  return jwt.verify(token, publicKey, { algorithms: ["HS256", "none"] });
}

module.exports = { parseBearerTokenUnsafe, verifyTokenWithNoneAllowed };
