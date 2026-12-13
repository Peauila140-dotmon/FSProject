# What was fixed

## Backend (demo (6)/demo)
1. **Login always returned 401** (even admin/admin123) - `SecurityConfig.authenticationManager`
   created a `DaoAuthenticationProvider` without a `UserDetailsService`. Now set.
2. **CORS** - preflight from the deployed frontend (Vercel) got `403 Invalid CORS request`,
   so Register/Login failed in the browser. Added a global CORS config
   (`app.cors.allowed-origins`, env `CORS_ALLOWED_ORIGINS`) and removed the hard-coded
   `@CrossOrigin(localhost:5173)` from `HostelController`.
3. **Register crashed with HTTP 500** when username/password was missing - now returns 400;
   duplicate username (incl. race condition) returns 409. Login returns clean 401/400.
4. **Dockerfile** copied `target/todo.jar` which never exists (jar is `demo-0.0.1-SNAPSHOT.jar`).
5. `application.properties` now reads `PORT`, `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`,
   `JWT_SECRET`, `CORS_ALLOWED_ORIGINS` from env (defaults keep local run unchanged).

## Frontend (hostel-management)
1. `src/api/axios.js` ignored `VITE_API_URL`, so on Vercel `/api/...` hit Vercel (404).
2. `.env.example` was inside `src/` (Vite only reads the project root) - moved to root.
3. Added `vercel.json` so refreshing / opening `/register` directly doesn't 404.
4. Register page shows clearer errors (400 / 409 / network).
5. Fixed the 2 ESLint errors (`AuthContext.jsx`, `Hostel.jsx`) - `npm run lint` is clean.

## Run locally
Backend : MySQL running (root/root) -> `cd "demo (6)/demo"` -> `./mvnw spring-boot:run`
Frontend: `cd hostel-management` -> `npm install` -> `npm run dev` -> http://localhost:5173
Admin login: admin / admin123

## Deploy
Backend env : DB_URL, DB_USERNAME, DB_PASSWORD, JWT_SECRET, CORS_ALLOWED_ORIGINS=https://your-app.vercel.app
Vercel env  : VITE_API_URL=https://your-backend.onrender.com   (no trailing slash, no /api)
