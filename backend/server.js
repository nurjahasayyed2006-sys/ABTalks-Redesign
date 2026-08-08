const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { readDB } = require("./config/db");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
  credentials: false,
}));
app.use(express.json());

app.use("/api/auth", require("./routes/auth"));
app.use("/api", require("./routes/missions"));

app.get("/api/leaderboard", (req, res) => {
  const db = readDB();
  const leaderboard = [...db.users]
    .sort((a, b) => (b.xp || 0) - (a.xp || 0))
    .map((u, i) => ({ rank: i + 1, id: u.id, name: u.name, track: u.track, xp: u.xp || 0, streak: u.streak || 0 }));
  res.json({ leaderboard });
});

app.get("/", (_req, res) => res.json({ message: "ABTalks backend is running 🚀" }));

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => console.log(`ABTalks backend running on http://localhost:${PORT}`));
