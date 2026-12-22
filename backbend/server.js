require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const cors = require("cors");

const keysRouter = require("./routes/keys");

const app = express();

app.use(helmet());
app.use(cors({
  origin: process.env.ALLOWED_ORIGIN || false
}));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "VortexAuth API",
    status: "online",
    version: "1.0.0"
  });
});

app.use("/api/keys", keysRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`VortexAuth API running on port ${PORT}`);
});
