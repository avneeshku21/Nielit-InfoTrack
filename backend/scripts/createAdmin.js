/**
 * Admin Seed Script — NIELIT-InfoTrack
 * Creates the first Admin account directly in MongoDB.
 * Run: node scripts/createAdmin.js
 *
 * Default credentials (change after first login):
 *   Email:    admin@nielit.gov.in
 *   Password: Admin@NIELIT123
 */

import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load .env from parent directory (backend root)
dotenv.config({ path: join(__dirname, "../.env") });

// ── Inline schema (avoids model re-registration issues) ──────────────────────
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true, unique: true },
    photo: {
      public_id: { type: String, required: true },
      url: { type: String, required: true },
    },
    education: { type: String, required: true },
    role: { type: String, required: true, enum: ["User", "Admin"] },
    password: { type: String, required: true },
    address: { type: String, default: "" },
    currentCourse: { type: String, default: "" },
    college: { type: String, default: "" },
    cgpa: { type: Number, default: null },
    relevantCoursework: { type: [String], default: [] },
    socialLinks: {
      linkedin: { type: String, default: "" },
      github: { type: String, default: "" },
      portfolio: { type: String, default: "" },
    },
    token: { type: String },
  },
  { timestamps: true }
);

const AdminUser = mongoose.model("User", userSchema);

// ── Admin account details ─────────────────────────────────────────────────────
const ADMIN_CREDENTIALS = {
  name: "NIELIT Admin",
  email: "admin@nielit.gov.in",
  phone: "01144446777",
  password: "Admin@NIELIT123",
  education: "MCA",
  role: "Admin",
  college: "NIELIT Delhi",
  address: "NIELIT Bhawan, Dwarka, New Delhi - 110077",
  photo: {
    public_id: "nielit_default_admin_avatar",
    url: "https://ui-avatars.com/api/?name=NIELIT+Admin&background=6366f1&color=ffffff&size=256&bold=true&font-size=0.4",
  },
};

// ── Main ──────────────────────────────────────────────────────────────────────
async function createAdmin() {
  const mongoUrl = process.env.MONGO_URL;
  if (!mongoUrl) {
    console.error("❌  MONGO_URL is not set in backend/.env");
    process.exit(1);
  }

  try {
    console.log("\n🔗  Connecting to MongoDB…");
    await mongoose.connect(mongoUrl);
    console.log("✅  Connected to MongoDB\n");

    // ── Check if this email already exists ──────────────────────────────────
    const existing = await AdminUser.findOne({ email: ADMIN_CREDENTIALS.email });

    if (existing) {
      if (existing.role === "Admin") {
        console.log(`ℹ️   Admin account already exists for: ${ADMIN_CREDENTIALS.email}`);
        console.log("    No changes were made.\n");
      } else {
        await AdminUser.findByIdAndUpdate(existing._id, { role: "Admin" });
        console.log(`✅  Existing user upgraded to Admin role: ${ADMIN_CREDENTIALS.email}\n`);
      }
      await mongoose.disconnect();
      return;
    }

    // ── Check if phone already used ─────────────────────────────────────────
    const phoneExists = await AdminUser.findOne({ phone: ADMIN_CREDENTIALS.phone });
    if (phoneExists) {
      console.error(`❌  Phone ${ADMIN_CREDENTIALS.phone} is already in use by another account.`);
      await mongoose.disconnect();
      process.exit(1);
    }

    // ── Create admin ────────────────────────────────────────────────────────
    const hashedPassword = await bcrypt.hash(ADMIN_CREDENTIALS.password, 10);

    const admin = new AdminUser({
      ...ADMIN_CREDENTIALS,
      password: hashedPassword,
    });

    await admin.save();

    console.log("╔═══════════════════════════════════════════╗");
    console.log("║      ✅  ADMIN ACCOUNT CREATED            ║");
    console.log("╠═══════════════════════════════════════════╣");
    console.log(`║  Name     : ${ADMIN_CREDENTIALS.name.padEnd(29)}║`);
    console.log(`║  Email    : ${ADMIN_CREDENTIALS.email.padEnd(29)}║`);
    console.log(`║  Password : ${ADMIN_CREDENTIALS.password.padEnd(29)}║`);
    console.log(`║  Role     : ${ADMIN_CREDENTIALS.role.padEnd(29)}║`);
    console.log("╠═══════════════════════════════════════════╣");
    console.log("║  ⚠️  IMPORTANT: Change the password        ║");
    console.log("║      after your first login!              ║");
    console.log("╚═══════════════════════════════════════════╝\n");

    await mongoose.disconnect();
    console.log("🔌  Disconnected from MongoDB. Done!\n");
  } catch (error) {
    console.error("❌  Error creating admin:", error.message);
    if (error.code === 11000) {
      console.error("    A duplicate key error occurred (email or phone already in use).");
    }
    try { await mongoose.disconnect(); } catch (_) {}
    process.exit(1);
  }
}

createAdmin();
