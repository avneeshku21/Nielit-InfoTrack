import express    from "express";
import dotenv     from "dotenv";
import mongoose   from "mongoose";
import os         from "os";
import path       from "path";
import userRoute          from "./routes/user.route.js";
import fileUpload         from "express-fileupload";
import { v2 as cloudinary } from "cloudinary";
import courseRoute        from "./routes/course.route.js";
import cookieParser       from "cookie-parser";
import cors               from "cors";
import courseScheduleRoutes from "./routes/courseSchedule.route.js";
import resultRoute        from "./routes/result.route.js";

// ─── 1. Load .env ─────────────────────────────────────────────────────────
dotenv.config();

const app = express();

// ─── 2. Validate required env vars ────────────────────────────────────────
const REQUIRED_ENV = ["MONGO_URL","JWT_SECRET_KEY","CLOUD_NAME","CLOUD_API_KEY","CLOUD_SECRET_KEY"];
const missingEnv = REQUIRED_ENV.filter((key) => !process.env[key]);
if (missingEnv.length > 0) {
  console.error("Missing required env variables:", missingEnv.join(", "));
  // Don't process.exit on Vercel serverless — just warn
  if (process.env.NODE_ENV !== "production") process.exit(1);
}

// ─── 3. MongoDB — serverless-safe connection ──────────────────────────────
// Reuse connection across serverless invocations (Vercel keeps warm instances)
let dbConnected = false;
const connectDB = async () => {
  if (dbConnected || mongoose.connection.readyState === 1) return;
  try {
    await mongoose.connect(process.env.MONGO_URL);
    dbConnected = true;
    console.log("MongoDB Connected ->", process.env.MONGO_URL.split("@")[1]?.split("?")[0]);
  } catch (err) {
    console.error("MongoDB Error:", err.message);
    throw err;
  }
};
// Connect immediately (non-serverless) or on first request (serverless)
if (process.env.VERCEL !== "1") {
  connectDB();
}

// Middleware: ensure DB is connected on every Vercel request
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch {
    res.status(503).json({ message: "Database connection failed" });
  }
});

// ─── 4. CORS — allow Vercel frontend + localhost dev ──────────────────────
const ALLOWED_ORIGINS = [
  process.env.FRONTEND_URL,          // production Vercel URL
  "https://nielit-info-track.vercel.app",
  "https://srv-cujpaurv2p9s738528i0.onrender.com",
  "http://localhost:5173",
  "http://localhost:4173",
  "http://localhost:3000",
].filter(Boolean);

app.use(cors({
  origin: (origin, cb) => {
    if (!origin) return cb(null, true);                 // curl / Postman / SSR
    if (ALLOWED_ORIGINS.some(o => origin.startsWith(o))) return cb(null, true);
    cb(new Error(`CORS: origin ${origin} not allowed`));
  },
  credentials:    true,
  methods:        ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));
app.options("*", cors());   // pre-flight for all routes

// ─── 5. Core middleware ────────────────────────────────────────────────────
app.use(express.json());
app.use(cookieParser());
app.use(fileUpload({
  useTempFiles:     true,
  tempFileDir:      path.join(os.tmpdir(), "nielit-uploads"),
  createParentPath: true,
  limits:           { fileSize: 10 * 1024 * 1024 },
  abortOnLimit:     true,
}));

// ─── 6. Cloudinary ────────────────────────────────────────────────────────
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key:    process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_SECRET_KEY,
});

// ─── 7. Health check ──────────────────────────────────────────────────────
app.get("/health", (req, res) =>
  res.json({ status: "ok", timestamp: new Date().toISOString(), env: process.env.NODE_ENV })
);

// ─── 8. API Routes ────────────────────────────────────────────────────────
app.use("/api/users",          userRoute);
app.use("/api/courses",        courseRoute);
app.use("/api/courseSchedule", courseScheduleRoutes);
app.use("/api/results",        resultRoute);

// ─── 9. 404 ───────────────────────────────────────────────────────────────
app.use((req, res) =>
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` })
);

// ─── 10. Error handler ────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(500).json({ message: "Internal Server Error" });
});

// ─── 11. Start server (only when NOT on Vercel) ───────────────────────────
const PORT = process.env.PORT || 4002;
if (process.env.VERCEL !== "1") {
  app.listen(PORT, () =>
    console.log(`Server running on http://localhost:${PORT}`)
  );
}

// ─── 12. Export for Vercel serverless function ────────────────────────────
export default app;