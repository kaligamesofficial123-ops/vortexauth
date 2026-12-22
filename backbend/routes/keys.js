const express = require("express");
const crypto = require("crypto");
const router = express.Router();

const keyController = require("../controllers/keysController");

// Only the owner can create API keys.
function requireAdmin(req, res, next) {
  const token = req.headers["x-admin-token"];
  const secret = process.env.ADMIN_TOKEN;

  if (!token || !secret) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized"
    });
  }

  const supplied = Buffer.from(token);
  const expected = Buffer.from(secret);

  if (
    supplied.length !== expected.length ||
    !crypto.timingSafeEqual(supplied, expected)
  ) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized"
    });
  }

  next();
}

router.post("/", requireAdmin, keyController.createKey);
router.post("/verify", keyController.verifyKey);

module.exports = router;
