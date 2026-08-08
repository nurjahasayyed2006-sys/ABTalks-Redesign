const { readDB, writeDB } = require("../config/db");

const baseMissions = [
  { title: "Build an AI Study Planner", description: "Create a study planner that helps students organize subjects, deadlines and study sessions.", durationMinutes: 90, difficulty: "Intermediate", category: "Web + AI", xpReward: 50, steps: ["Create the basic UI", "Add subjects and deadlines", "Add planner logic", "Push your project to GitHub"], objectives: ["Build the interface", "Add planner functionality", "Push the project to GitHub"] },
  { title: "Build a Student Expense Tracker", description: "Create a simple expense tracker with categories, totals and a clean student-friendly dashboard.", durationMinutes: 75, difficulty: "Beginner", category: "Web + Data", xpReward: 50, steps: ["Create the expense form", "Store expenses", "Calculate totals", "Add a useful README"], objectives: ["Add expenses", "Show totals", "Document the project"] },
  { title: "Create a Portfolio Landing Page", description: "Build a polished portfolio homepage that explains who you are and what you can build.", durationMinutes: 60, difficulty: "Beginner", category: "Frontend", xpReward: 50, steps: ["Plan the sections", "Build responsive layout", "Add project cards", "Publish or push to GitHub"], objectives: ["Hero section", "Projects section", "Responsive design"] },
];

function getMission(day) {
  const index = (day - 1) % baseMissions.length;
  const m = baseMissions[index];
  return { ...m, day, title: day === 12 ? baseMissions[0].title : m.title };
}

function userState(user, mission) {
  return {
    ...mission,
    currentStep: Number(user.mission_steps?.[String(mission.day)] ?? 0),
    completed: (user.completed_days || []).includes(mission.day),
  };
}

function stats(user, db) {
  const completed = user.completed_days || [];
  const xp = user.xp || completed.length * 50;
  const level = Math.floor(xp / 250) + 1;
  const currentDay = Math.min(60, completed.length + 1);
  const journeyPercent = Math.round((completed.length / 60) * 100);
  const ranked = [...db.users].sort((a, b) => (b.xp || 0) - (a.xp || 0));
  const rank = Math.max(1, ranked.findIndex((u) => u.id === user.id) + 1);
  return { xp, level, currentDay, journeyPercent, rank };
}

exports.dashboard = (req, res) => {
  const db = readDB();
  const user = db.users.find((u) => u.id === req.user.id);
  const s = stats(user, db);
  const mission = getMission(s.currentDay);
  const badges = [
    { code: "first-build", emoji: "🌱", name: "First Build", unlocked: (user.completed_days || []).length >= 1 },
    { code: "week-one", emoji: "🔥", name: "Week One", unlocked: (user.completed_days || []).length >= 7 },
    { code: "double-digits", emoji: "⚡", name: "Double Digits", unlocked: (user.completed_days || []).length >= 10 },
    { code: "halfway", emoji: "💎", name: "Halfway Hero", unlocked: (user.completed_days || []).length >= 30 },
    { code: "certified", emoji: "🏆", name: "Certified Builder", unlocked: (user.completed_days || []).length >= 60 },
  ];

  const leaderboard = [...db.users]
    .sort((a, b) => (b.xp || 0) - (a.xp || 0))
    .slice(0, 10)
    .map((u) => ({ id: u.id, name: u.name, track: u.track, xp: u.xp || 0 }));

  res.json({
    user: {
      id: user.id, name: user.name, email: user.email, track: user.track,
      xp: s.xp, level: s.level, streak: user.streak || 0,
      currentDay: s.currentDay, journeyPercent: s.journeyPercent,
      completedDays: user.completed_days || [], rank: s.rank,
    },
    todaysMission: userState(user, mission),
    badges,
    leaderboard,
  });
};

exports.getMissionByDay = (req, res) => {
  const db = readDB();
  const user = db.users.find((u) => u.id === req.user.id);
  const day = Number(req.params.day);
  if (!Number.isInteger(day) || day < 1 || day > 60) return res.status(400).json({ error: "Invalid mission day" });
  res.json({ mission: userState(user, getMission(day)) });
};

exports.currentMission = (req, res) => {
  const db = readDB();
  const user = db.users.find((u) => u.id === req.user.id);
  const s = stats(user, db);
  res.json({ mission: userState(user, getMission(s.currentDay)) });
};

exports.setStep = (req, res) => {
  const db = readDB();
  const user = db.users.find((u) => u.id === req.user.id);
  const day = Number(req.params.day);
  const stepIndex = Number(req.body.stepIndex);
  const mission = getMission(day);
  if (!Number.isInteger(stepIndex) || stepIndex < 0 || stepIndex >= mission.steps.length) return res.status(400).json({ error: "Invalid mission step" });
  user.mission_steps = user.mission_steps || {};
  user.mission_steps[String(day)] = stepIndex;
  writeDB(db);
  res.json({ ok: true, currentStep: stepIndex });
};

exports.complete = (req, res) => {
  const db = readDB();
  const user = db.users.find((u) => u.id === req.user.id);
  const day = Number(req.params.day);
  if (!Number.isInteger(day) || day < 1 || day > 60) return res.status(400).json({ error: "Invalid mission day" });
  user.completed_days = user.completed_days || [];
  if (user.completed_days.includes(day)) {
    return res.json({ message: "Mission already completed", user: { xp: user.xp || 0, level: Math.floor((user.xp || 0) / 250) + 1, streak: user.streak || 0 }, newBadges: [] });
  }

  const today = new Date().toISOString().slice(0, 10);
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  if (user.last_completed_date === yesterday) user.streak = (user.streak || 0) + 1;
  else if (user.last_completed_date !== today) user.streak = 1;
  user.last_completed_date = today;

  user.completed_days.push(day);
  user.completed_days.sort((a, b) => a - b);
  user.xp = (user.xp || 0) + getMission(day).xpReward;
  user.mission_steps = user.mission_steps || {};
  user.mission_steps[String(day)] = getMission(day).steps.length - 1;
  writeDB(db);

  const unlocked = [];
  if (user.completed_days.length === 1) unlocked.push({ code: "first-build" });
  if (user.completed_days.length === 7) unlocked.push({ code: "week-one" });
  if (user.completed_days.length === 10) unlocked.push({ code: "double-digits" });
  if (user.completed_days.length === 30) unlocked.push({ code: "halfway" });
  if (user.completed_days.length === 60) unlocked.push({ code: "certified" });

  res.json({ message: "Mission completed 🎉", user: { xp: user.xp, level: Math.floor(user.xp / 250) + 1, streak: user.streak }, newBadges: unlocked });
};
