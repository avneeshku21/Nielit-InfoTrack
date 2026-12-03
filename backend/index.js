import express  from "express";
import dotenv   from "dotenv";
import mongoose from "mongoose";
import os       from "os";
import path     from "path";
import userRoute          from "./routes/user.route.js";
import fileUpload         from "express-fileupload";
import { v2 as cloudinary } from "cloudinary";
import courseRoute        from "./routes/course.route.js";
import cookieParser       from "cookie-parser";
import cors               from "cors";
import courseScheduleRoutes from "./routes/courseSchedule.route.js";
import resultRoute        from "./routes/result.route.js";

const app = express();

// ─── 1. Load .env FIRST ─────────────────────────────────────────────────────
dotenv.config();

// ─── 2. Validate required .env variables ────────────────────────────────────
const REQUIRED_ENV = ["MONGO_URL","JWT_SECRET_KEY","CLOUD_NAME","CLOUD_API_KEY","CLOUD_SECRET_KEY"];
const missingEnv = REQUIRED_ENV.filter((key) => !process.env[key]);
if (missingEnv.length > 0) {
  console.error("Missing required .env variables:", missingEnv.join(", "));
  process.exit(1);
}

// ─── 3. Constants from .env ─────────────────────────────────────────────────
const PORT      = process.env.PORT      || 4001;
const MONGO_URL = process.env.MONGO_URL;

// Use OS temp folder (cross-platform: works on Windows AND Linux/Mac)
const TEMP_DIR  = path.join(os.tmpdir(), "nielit-uploads");

// ─── 4. Startup banner ──────────────────────────────────────────────────────
console.log("╔══════════════════════════════════════════════════╗");
console.log("║          NIELIT-InfoTrack  Backend               ║");
console.log("╠══════════════════════════════════════════════════╣");
console.log(`║  PORT          : ${String(PORT).padEnd(31)}║`);
console.log(`║  MONGO_URL     : ${MONGO_URL.substring(0,31).padEnd(31)}║`);
console.log(`║  JWT_SECRET    : ${"[loaded from .env]".padEnd(31)}║`);
console.log(`║  CLOUD_NAME    : ${(process.env.CLOUD_NAME || "").padEnd(31)}║`);
console.log(`║  IMG TEMP DIR  : ${TEMP_DIR.substring(0,31).padEnd(31)}║`);
console.log(`║  NODE_ENV      : ${(process.env.NODE_ENV || "development").padEnd(31)}║`);
console.log("╚══════════════════════════════════════════════════╝");

// ─── 5. Middleware ───────────────────────────────────────────────────────────
app.use(cors({
  origin:         process.env.FRONTEND_URL || "http://localhost:5173",
  credentials:    true,
  methods:        ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(express.json());
app.use(cookieParser());

// File upload — uses OS-native temp folder (fixes /tmp/ Windows bug)
app.use(fileUpload({
  useTempFiles:     true,
  tempFileDir:      TEMP_DIR,     // Windows: C:\Users\...\AppData\Local\Temp\nielit-uploads
  createParentPath: true,          // auto-create temp folder if missing
  limits:           { fileSize: 10 * 1024 * 1024 }, // 10 MB max
  abortOnLimit:     true,
}));

// ─── 6. Cloudinary — credentials from .env ──────────────────────────────────
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key:    process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_SECRET_KEY,
});
console.log(`Cloudinary configured  -> cloud_name: ${process.env.CLOUD_NAME}`);

// ─── 7. MongoDB — URL from .env ──────────────────────────────────────────────
mongoose
  .connect(MONGO_URL)
  .then(() =>
    console.log("MongoDB Connected ->", MONGO_URL.split("@")[1]?.split("?")[0] || "connected")
  )
  .catch((err) => {
    console.error("MongoDB Connection Error:", err.message);
    process.exit(1);
  });

// ─── 8. Routes ───────────────────────────────────────────────────────────────
app.use("/api/users",          userRoute);
app.use("/api/courses",        courseRoute);
app.use("/api/courseSchedule", courseScheduleRoutes);
app.use("/api/results",        resultRoute);

// ─── 9. 404 Handler ──────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
});

// ─── 10. Global Error Handler ────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error("Unhandled Error:", err.message);
  res.status(500).json({ message: "Internal Server Error" });
});

// ─── 11. Start Server ────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
