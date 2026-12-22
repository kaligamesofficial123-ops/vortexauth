
require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const cors = require("cors");

const keysRouter = require("./routes/keys");
const authenticate = require("./middleware/authenticate");

const app = express();

app.use(helmet());

app.use(cors({
  origin: process.env.ALLOWED_ORIGIN || false
}));

app.use(express.json({ limit: "10kb" }));

// API homepage
app.get("/", (req, res) => {
  res.json({
    name: "VortexAuth API",
    status: "online",
    version: "1.0.0"
  });
});

// API key routes
app.use("/api/keys", keysRouter);

// Protected test endpoint
app.get("/api/protected", authenticate, (req, res) => {
  res.json({
    success: true,
    message: "Welcome to VortexAuth! Your API key is valid."
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "Endpoint not found"
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error("VortexAuth error:", err.message);

  res.status(500).json({
    success: false,
    error: "Internal server error"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`VortexAuth API running on port ${PORT}`);
});
