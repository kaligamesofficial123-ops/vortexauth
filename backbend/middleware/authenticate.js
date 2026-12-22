const crypto = require("crypto");

const API_KEY_PREFIX = "vtx_";

function authenticate(req, res, next) {
  const apiKey = req.headers["x-api-key"];

  if (!apiKey || !apiKey.startsWith(API_KEY_PREFIX)) {
    return res.status(401).json({
      success: false,
      error: "Invalid or missing API key"
    });
  }

  // Key verification will be connected to our database next.
  return res.status(501).json({
    success: false,
    error: "API key verification is not configured yet"
  });
}

module.exports = authenticate;
