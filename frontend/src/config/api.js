/**
 * API base URL — auto-detected by environment:
 *   • Vercel full-stack deployment: "" (same origin, /api/* routes handled by Vercel)
 *   • Separate backend deployment:  VITE_API_URL env var (e.g. https://backend.onrender.com)
 *   • Local development:            http://localhost:4002
 */
const envUrl = import.meta.env.VITE_API_URL;

export const API_URL =
  envUrl !== undefined
    ? envUrl                              // Explicitly set (Render/Railway URL)
    : import.meta.env.DEV
      ? "http://localhost:4002"           // Local development
      : "";                               // Vercel full-stack (same domain)