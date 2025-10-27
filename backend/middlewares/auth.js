import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

// Use env-configurable JWT secret and expiration
const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret_key_here_change_in_production";
const JWT_EXPIRES = process.env.JWT_EXPIRES || "365d"; // long-lived by default

export function signToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES });
}

export function requireAuth(req, res, next) {
  const auth = req.headers.authorization || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
  if (!token) return res.status(401).json({ message: "No token" });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

export function requireRole(role) {
  return (req, res, next) => {
    if (req.user?.role !== role) return res.status(403).json({ message: "Forbidden" });
    next();
  };
}
