import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

// JWT_SECRET_KEY is always read from process.env (loaded via dotenv in index.js)
const createTokenAndSaveCookies = async (userId, res) => {
  const secretKey = process.env.JWT_SECRET_KEY;
  if (!secretKey) {
    throw new Error("JWT_SECRET_KEY is not set in environment variables (.env)");
  }

  const token = jwt.sign({ userId }, secretKey, {
    expiresIn: "7d",
  });

  res.cookie("jwt", token, {
    httpOnly: true,
    secure:   process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    maxAge:   7 * 24 * 60 * 60 * 1000, // 7 days in ms
  });

  await User.findByIdAndUpdate(userId, { token });
  return token;
};

export default createTokenAndSaveCookies;