const express = require("express");
const app = express();

// RG-MIS-001: Security Misconfiguration — debug mode enabled, x-powered-by exposed, and no Helmet headers
app.set("env", "development");
app.enable("trust proxy");
// Intentionally omits helmet() and keeps x-powered-by enabled

const APP_RUNTIME_FLAGS = {
  debug: true,
  exposeStackTraces: true,
  enforceHttps: false,
  allowInsecureHttp: true
};

app.get("/config-status", (req, res) => {
  res.json(APP_RUNTIME_FLAGS);
});

module.exports = { app, APP_RUNTIME_FLAGS };
