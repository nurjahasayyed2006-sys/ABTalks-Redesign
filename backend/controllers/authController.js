const crypto = require("crypto");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { readDB, writeDB } = require("../config/db");

const JWT_SECRET = process.env.JWT_SECRET || "abtalks_secret_key";

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    college: user.college,
    track: user.track,
    streak: user.streak || 0,
    completed_days: user.completed_days || [],
  };
}

function makeToken(user) {
  return jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: "7d" });
}

exports.signup = async (req, res) => {
  try {
    const { name, email, password, college, track } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: "Name, email and password are required" });
    if (password.length < 6) return res.status(400).json({ error: "Password must be at least 6 characters" });

    const db = readDB();
    const normalizedEmail = email.trim().toLowerCase();
    if (db.users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      return res.status(409).json({ error: "User already exists. Please login." });
    }

    const user = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: normalizedEmail,
      college: college?.trim() || "Engineering College",
      track: track || "Web Warrior",
      streak: 0,
      xp: 0,
      completed_days: [],
      last_completed_date: null,
      mission_steps: {},
      password: await bcrypt.hash(password, 10),
      created_at: new Date().toISOString(),
    };

    db.users.push(user);
    writeDB(db);
    res.status(201).json({ message: "Account created successfully 🚀", token: makeToken(user), user: publicUser(user) });
  } catch (e) {
    console.error("Signup error:", e);
    res.status(500).json({ error: "Could not create account" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Email and password are required" });

    const db = readDB();
    const user = db.users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!user) return res.status(404).json({ error: "User not found. Create an account first." });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ error: "Wrong password" });

    res.json({ message: "Login successful 🚀", token: makeToken(user), user: publicUser(user) });
  } catch (e) {
    console.error("Login error:", e);
    res.status(500).json({ error: "Could not login" });
  }
};

exports.me = (req, res) => res.json({ user: publicUser(req.user) });
