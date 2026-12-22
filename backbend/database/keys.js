const crypto = require("crypto");

// Temporary in-memory key storage.
// Keys will disappear when the server restarts.
// We'll replace this with persistent storage later.

const keys = new Map();

function generateKey() {
  return "vtx_" + crypto.randomBytes(32).toString("hex");
}

function saveKey(key) {
  const hash = crypto
    .createHash("sha256")
    .update(key)
    .digest("hex");

  keys.set(hash, {
    createdAt: new Date().toISOString(),
    active: true
  });

  return hash;
}

function verifyKey(key) {
  const hash = crypto
    .createHash("sha256")
    .update(key)
    .digest("hex");

  return keys.get(hash)?.active === true;
}

module.exports = {
  generateKey,
  saveKey,
  verifyKey
};
