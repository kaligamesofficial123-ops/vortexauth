const keyStore = require("../database/keys");

function authenticate(req, res, next) {
  const apiKey = req.headers["x-api-key"];

  if (!apiKey || !keyStore.verifyKey(apiKey)) {
    return res.status(401).json({
      success: false,
      error: "Invalid or missing API key"
    });
  }

  next();
}

module.exports = authenticate;
