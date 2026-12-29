// RG-APP-019: Insecure CORS Configuration — wildcard origin combined with credentials (CWE-942)
function permissiveCors(req, res, next) {
  const origin = req.headers.origin || "*";
  res.setHeader("Access-Control-Allow-Origin", origin === "*" ? "*" : origin);
  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  next();
}

module.exports = { permissiveCors };
