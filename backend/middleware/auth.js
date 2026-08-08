const jwt = require("jsonwebtoken");
const { readDB } = require("../config/db");

const JWT_SECRET = process.env.JWT_SECRET || "abtalks_secret_key";

function auth(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Missing or invalid Authorization header" });
  }

  const token = header.slice(7);
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const user = readDB().users.find((u) => u.id === payload.id);
    if (!user) return res.status(401).json({ error: "User for this token no longer exists" });
    req.user = user;
    next();
  } catch {
    return res.status(401).json({ error: "Invalid or expired authentication token" });
  }
}

module.exports = auth;
