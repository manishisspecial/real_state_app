# Production deployment

## Build & run (single server)

1. **Build the frontend** (from repo root or this folder):
   ```bash
   cd real-estate-app-new/frontend
   npm install
   npm run build
   ```

2. **Configure server**  
   In `real-estate-app-new/server`:
   - Copy `.env.example` to `.env` if needed.
   - Set `MONGO_URI` and optionally `PORT` (default 5000).

3. **Run in production mode** (serves API + built frontend from same port):
   ```bash
   cd real-estate-app-new/server
   set NODE_ENV=production
   node server.js
   ```
   On Linux/macOS: `NODE_ENV=production node server.js`

4. Open `http://localhost:5000` (or your `PORT`). The app serves:
   - `/` and all client routes (Home, Blogs, **Tools → EMI Calculator**, **Tools → Rental ROI Calculator**)
   - `/api/blogs`, `/api/auth`, `/uploads`

## Optional: build from server folder

From `real-estate-app-new/server`:
```bash
npm run build:frontend
```
This runs the frontend build; then start the server as above.

## Environment

- **Server** (`server/.env`): `MONGO_URI`, `PORT`, `JWT_SECRET` (if used).
- **Frontend**: In production the app uses the same origin for API calls. To point to another API host, set `REACT_APP_API_URL` when building (e.g. `REACT_APP_API_URL=https://api.example.com npm run build`).
