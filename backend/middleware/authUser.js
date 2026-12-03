import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken";

// isAuthenticated — reads JWT_SECRET_KEY from .env via process.env
export const isAuthenticated = async (req, res, next) => {
  try {
    const token = req.cookies.jwt;
    if (!token) {
      return res.status(401).json({ error: "User not authenticated" });
    }

    const secretKey = process.env.JWT_SECRET_KEY;
    if (!secretKey) {
      return res.status(500).json({ error: "Server configuration error: JWT_SECRET_KEY missing" });
    }

    const decoded = jwt.verify(token, secretKey);
    const user = await User.findById(decoded.userId);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ error: "User not authenticated" });
  }
};

// isAdmin — checks req.user.role set by isAuthenticated
export const isAdmin = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      return res.status(401).json({ error: "User not authenticated or role not defined" });
    }
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: `User with role ${req.user.role} is not allowed` });
    }
    next();
  };
};