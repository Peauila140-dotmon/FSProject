import axios from "axios";

// FIX: VITE_API_URL was documented in .env.example but never used, so on Vercel
// every call went to "/api" on Vercel itself (404) instead of your backend.
//  - local dev : leave VITE_API_URL empty -> uses "/api" + the Vite proxy (vite.config.js)
//  - production: VITE_API_URL=https://your-backend.onrender.com
const apiBase = (import.meta.env.VITE_API_URL || "").trim().replace(/\/+$/, "");

const api = axios.create({ baseURL: `${apiBase}/api` });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isAuthCall = error.config?.url?.startsWith("/auth");
    if (error.response?.status === 401 && !isAuthCall) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;
