const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.X_ZOHO_CATALYST_LISTEN_PORT || process.env.PORT || 9000;

app.use(express.json());
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN
      ? process.env.CLIENT_ORIGIN.split(",")
      : true,
  })
);

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "tally-api", time: new Date().toISOString() });
});

app.listen(PORT, () => console.log(`Tally API listening on ${PORT}`));
