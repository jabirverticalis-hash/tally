# Tally – expense splitting app

- `client/` React + Vite frontend, deployed with Catalyst **Slate** from GitHub
- `server/` Node.js + Express API, deployed to Catalyst **AppSail**

## Run locally
```bash
cd server && npm install && npm start      # http://localhost:9000
cd client && npm install && npm run dev    # http://localhost:5173 (proxies /api to :9000)
```

## Deploy
**Client (Slate):** Catalyst console > Slate > create app from this GitHub repo.
Root directory `client`, build command `npm run build`, output directory `dist`.
Add env var `VITE_API_URL` = your AppSail URL (no trailing slash).

**Server (AppSail):** run `catalyst init` in the repo root, add AppSail with source `server`,
then `catalyst deploy`. Set env var `CLIENT_ORIGIN` = your Slate app URL (for CORS).
