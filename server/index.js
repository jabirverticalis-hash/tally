const express = require("express");

const app = express();
const PORT = process.env.X_ZOHO_CATALYST_LISTEN_PORT || process.env.PORT || 9000;

app.use(express.json());

// CORS headers are added by Catalyst itself (Settings > Authorized Domains),
// so the app must not add its own or browsers see duplicate headers and block the request.

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "tally-api", time: new Date().toISOString() });
});

app.listen(PORT, () => console.log(`Tally API listening on ${PORT}`));
