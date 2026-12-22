const express = require("express");
const router = express.Router();

// Temporary health check for the keys API
router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "VortexAuth Keys API is running"
  });
});

module.exports = router;
