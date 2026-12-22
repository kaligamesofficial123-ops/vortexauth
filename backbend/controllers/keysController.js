const keyStore = require("../database/keys");

function createKey(req, res) {
  const key = keyStore.generateKey();

  keyStore.saveKey(key);

  res.status(201).json({
    success: true,
    message: "API key created successfully",
    apiKey: key,
    warning: "Save this key now. It will only be shown once."
  });
}

function verifyKey(req, res) {
  const key = req.headers["x-api-key"];

  if (!key || !keyStore.verifyKey(key)) {
    return res.status(401).json({
      success: false,
      message: "Invalid API key"
    });
  }

  res.json({
    success: true,
    message: "API key is valid"
  });
}

module.exports = {
  createKey,
  verifyKey
};
