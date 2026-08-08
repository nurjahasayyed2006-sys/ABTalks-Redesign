import { useEffect, useState } from "react";
import "./App.css";
import Login from "./components/login";
import Signup from "./components/signup";

const tracks = [
  { title: "Web Warrior", icon: "🌐", description: "Build websites and real web products." },
  { title: "AI Explorer", icon: "🤖", description: "Build useful products with AI." },
  { title: "Data Detective", icon: "📊", description: "Turn data into useful decisions." },
  { title: "Cyber Guardian", icon: "🔐", description: "Learn security by building and breaking." },
];

function getUser() {
  try { return JSON.parse(localStorage.getItem("user") || "null"); }
  catch { return null; }
}

function App() {
  const path = window.location.pathname;
  if (path === "/login") return <Login />;
  if (path === "/signup") return <Signup />;
  if (path === "/dashboard") return <Dashboard />;
  if (path.startsWith("/day/")) return <Mission />;
  return <Home />;
}

function Navbar() {
  const user = getUser();
  const path = window.location.pathname;
  return (
    <header className="navbar">
      <a href="/" className="brand"><span className="brand-mark">A</span><span>ABTalks</span></a>
      <nav className="nav-links">
        <a href="/" className={path === "/" ? "nav-active" : ""}>Home</a>
        <a href="/dashboard" className={path === "/dashboard" ? "nav-active" : ""}>Dashboard</a>
        <a href="/day/12" className={path.startsWith("/day/") ? "nav-active" : ""}>Today's Build</a>
      </nav>
      <div className="nav-right">
        {user ? (
          <a href="/dashboard" className="profile-pill">
            <span className="profile-avatar">{(user.name || "B").charAt(0).toUpperCase()}</span>
            <span>{user.name?.split(" ")[0] || "Builder"}</span>
          </a>
        ) : <a href="/login" className="nav-login">Login →</a>}
      </div>
    </header>
  );
}

function Home() {
  const [selectedTrack, setSelectedTrack] = useState("Web Warrior");
  return (
    <div className="site">
      <Navbar />
      <main>
        <section className="home-hero">
          <div className="hero-glow hero-glow-one" /><div className="hero-glow hero-glow-two" />
          <div className="hero-copy">
            <div className="eyebrow">🔥 60 DAYS · 1 BUILDER JOURNEY</div>
            <h1>Your degree is not<span> your proof.</span></h1>
            <p>Build real projects, collect proof, grow your skills and turn your student years into something recruiters can see.</p>
            <div className="hero-actions">
              <a href="/dashboard" className="primary-button">🚀 Start building</a>
              <a href="#tracks" className="outline-button">Explore ABTalks ↓</a>
            </div>
            <div className="hero-checks"><span>✓ Daily missions</span><span>✓ XP & streaks</span><span>✓ Portfolio proof</span></div>
          </div>
          <div className="hero-preview">
            <div className="preview-floating">🔥 11 day streak</div>
            <div className="preview-card">
              <div className="preview-top"><span>YOUR BUILDER ERA</span><span>LEVEL 5</span></div>
              <h3>Day 12 / 60</h3><div className="preview-progress"><div /></div>
              <div className="preview-percent"><strong>20%</strong><span>journey completed</span></div>
              <div className="preview-mission"><span>⚡ TODAY'S MISSION</span><strong>Build an AI Study Planner</strong><a href="/day/12">Open mission →</a></div>
            </div>
          </div>
        </section>

        <section className="home-section">
          <div className="section-heading"><span>WHY ABTALKS?</span><h2>Stop learning everything.<br />Start building something.</h2></div>
          <div className="feature-grid">
            <Feature icon="🎯" title="One mission" text="One focused challenge every day so you always know what to build." />
            <Feature icon="⚡" title="Real progress" text="Earn XP, maintain your streak and see your progress grow." />
            <Feature icon="💼" title="Real proof" text="Turn your work into GitHub projects and portfolio evidence." />
          </div>
        </section>

        <section className="home-section tracks-section" id="tracks">
          <div className="section-heading"><span>CHOOSE YOUR PATH</span><h2>Pick your builder identity.</h2><p>You don't need to master everything. Pick a direction and build.</p></div>
          <div className="track-grid">
            {tracks.map((track) => <button key={track.title} className={`track ${selectedTrack === track.title ? "track-selected" : ""}`} onClick={() => setSelectedTrack(track.title)}>
              <div className="track-icon">{track.icon}</div><h3>{track.title}</h3><p>{track.description}</p><span>{selectedTrack === track.title ? "✓ Selected" : "Choose →"}</span>
            </button>)}
          </div>
        </section>

        <section className="home-section journey-section">
          <div className="section-heading"><span>THE 60-DAY RUN</span><h2>From "I should build something"<br />to "I built this."</h2></div>
          <div className="journey-cards">
            <Journey number="01" title="Start" text="Choose your path and complete your first mission." />
            <Journey number="30" title="Level up" text="Your GitHub begins showing consistent real work." />
            <Journey number="60" title="Show proof" text="Finish with projects you can actually talk about." />
          </div>
        </section>

        <section className="home-mission">
          <div><span className="eyebrow">⚡ TODAY'S BUILD</span><h2>Your next project<br />is waiting.</h2><p>Stop saving tutorials for later. Open today's mission and build something useful.</p><a href="/day/12" className="primary-button">Start today's mission 🚀</a></div>
          <div className="mission-preview-large"><span>DAY 12 / 60</span><h3>Build an AI Study Planner</h3><div className="mission-meta"><span>⏱ 90 min</span><span>⚡ Intermediate</span><span>🤖 Web + AI</span></div><div className="reward-box"><span>MISSION REWARD</span><strong>+50 XP</strong></div></div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

const DEMO_MISSION = {
  day: 12,
  title: "Build an AI Study Planner",
  description: "Create a student-friendly planner that turns subjects, deadlines and available time into a practical study plan.",
  durationMinutes: 90,
  difficulty: "Intermediate",
  category: "Web + AI",
  xpReward: 50,
  steps: ["Create the planner UI", "Add subjects and deadlines", "Generate a study plan", "Publish your proof of work"],
  objectives: ["Build the interface", "Add planner functionality", "Publish a working demo"],
};

const DEMO_DASHBOARD = {
  user: {
    id: "demo-builder",
    name: "Builder",
    track: "AI Explorer",
    xp: 520,
    level: 3,
    streak: 11,
    currentDay: 12,
    journeyPercent: 18,
    rank: 7,
    completedDays: [1,2,3,4,5,6,7,8,9,10,11],
  },
  todaysMission: { ...DEMO_MISSION, currentStep: 1, completed: false },
  badges: [
    { code: "first-build", emoji: "🌱", name: "First Build", unlocked: true },
    { code: "week-one", emoji: "🔥", name: "Week One", unlocked: true },
    { code: "double-digits", emoji: "⚡", name: "Double Digits", unlocked: true },
    { code: "halfway", emoji: "💎", name: "Halfway Hero", unlocked: false },
    { code: "certified", emoji: "🏆", name: "Certified Builder", unlocked: false },
  ],
  leaderboard: [
    { id: "1", name: "Aarav", track: "Web Warrior", xp: 910 },
    { id: "2", name: "Zoya", track: "AI Explorer", xp: 840 },
    { id: "3", name: "Rohan", track: "Data Detective", xp: 760 },
    { id: "4", name: "Meera", track: "Cyber Guardian", xp: 690 },
    { id: "5", name: "Kabir", track: "Web Warrior", xp: 640 },
    { id: "6", name: "Anaya", track: "AI Explorer", xp: 580 },
    { id: "7", name: "You", track: "AI Explorer", xp: 520 },
  ],
};

function getProof() {
  try {
    return JSON.parse(localStorage.getItem("abt_proof") || '{"githubRepo":"","githubCommit":"","linkedin":""}');
  } catch {
    return { githubRepo: "", githubCommit: "", linkedin: "" };
  }
}

function Dashboard() {
  const [dash, setDash] = useState(DEMO_DASHBOARD);
  const [aiInput, setAiInput] = useState("");
  const [toast, setToast] = useState("");
  const [messages, setMessages] = useState([{ sender: "ai", text: "Hey! I'm your ABTalks Builder Coach. Ask me about projects, coding, internships, resumes, study plans or anything you're building." }]);

  const askAI = () => {
    const q = aiInput.trim(); if (!q) return;
    const l = q.toLowerCase();
    let a = "Break your problem into a small feature, build it, test it, and then move to the next one. Small shipped features beat huge unfinished projects.";
    if (l.includes("html") || l.includes("css")) a = "Use HTML for structure and CSS for layout. Build one small page and experiment in the browser instead of trying to memorize every property.";
    else if (l.includes("react")) a = "Think in components. Start with the UI, identify repeated pieces, and use state only where the interface needs to change.";
    else if (l.includes("python")) a = "Build a student expense tracker: add expenses, calculate totals, save data, then add charts or a database.";
    else if (l.includes("resume") || l.includes("internship")) a = "Prioritize 2–3 strong projects. Show the problem, what you built, technologies and measurable results. Keep GitHub consistent with your claims.";
    else if (l.includes("dbms") || l.includes("database") || l.includes("sql")) a = "Build a student management database and practice SELECT, JOIN, GROUP BY and normalization using real relationships.";
    else if (l.includes("study") || l.includes("exam")) a = "Try 45-minute blocks: 30 minutes learning, 10 minutes solving without notes, 5 minutes reviewing mistakes.";
    setMessages((m) => [...m, { sender: "user", text: q }, { sender: "ai", text: a }]); setAiInput("");
  };

  const completeDemoMission = () => {
    setDash((old) => ({
      ...old,
      user: { ...old.user, xp: old.user.xp + 50, streak: old.user.streak + 1, currentDay: 13, journeyPercent: 20 },
      todaysMission: { ...old.todaysMission, completed: true, currentStep: 3 },
    }));
    setToast("Mission complete! +50 XP 🔥");
    setTimeout(() => setToast(""), 2500);
  };

  const u = dash.user, mission = dash.todaysMission;
  return (
    <div className="dashboard-page"><Navbar /><main className="dashboard">
      <div className="demo-banner">✨ Demo mode — explore the experience without creating an account.</div>
      {toast && <div className="toast-message">{toast}</div>}
      <section className="welcome-row"><div><span className="welcome-label">BUILDER MODE · 60 DAY RUN</span><h1>HII, {u.name} 👋</h1><p>Ready to build something today? <span>{u.track}</span></p></div><div className="level-card"><span>LEVEL</span><strong>{u.level}</strong><small>{u.xp} XP</small></div></section>
      <section className="stats-row"><Stat icon="🔥" value={u.streak} label="Day streak" /><Stat icon="⚡" value={u.xp} label="Total XP" /><Stat icon="📈" value={`${u.journeyPercent}%`} label="Journey" /><Stat icon="🏆" value={`#${u.rank}`} label="Your rank" /></section>
      <section className="main-dashboard-grid">
        <div className="dashboard-card mission-card"><div className="card-top"><div><span className="card-label">TODAY'S MISSION</span><h2>{mission.title}</h2></div><span className="day-badge">DAY {mission.day}</span></div><p className="mission-description">{mission.description}</p><div className="mission-tags"><span>⏱ {mission.durationMinutes} min</span><span>⚡ {mission.difficulty}</span><span>🤖 {mission.category}</span></div><div className="mission-objectives">{mission.objectives.map((x, i) => <div key={x}><span>{`0${i + 1}`}</span><p>{x}</p></div>)}</div><a href="/day/12" className={`mission-button ${mission.completed ? "mission-complete" : ""}`}>{mission.completed ? `✓ Mission Completed · +${mission.xpReward} XP` : "Open Today's Mission →"}</a></div>
        <div className="dashboard-card ai-card"><div className="ai-heading"><div><span className="card-label">🤖 ABTALKS AI</span><h2>Builder Coach</h2></div><div className="ai-status"><span />Ready</div></div><div className="chat-window">{messages.map((m, i) => <div key={i} className={`chat-message ${m.sender === "user" ? "chat-user" : "chat-ai"}`}>{m.sender === "ai" && <span className="chat-avatar">🤖</span>}<p>{m.text}</p></div>)}</div><div className="ai-input"><input value={aiInput} onChange={(e) => setAiInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && askAI()} placeholder="Ask your builder coach..." /><button onClick={askAI}>↑</button></div></div>
      </section>
      <section className="dashboard-card progress-card"><div className="progress-header"><div><span className="card-label">YOUR JOURNEY</span><h2>60 days. One builder.</h2></div><strong>{u.journeyPercent}%</strong></div><div className="big-progress"><div className="big-progress-fill" style={{ width: `${u.journeyPercent}%` }} /></div><div className="days-grid">{Array.from({ length: 60 }, (_, i) => i + 1).map((d) => <div key={d} className={u.completedDays.includes(d) ? "day-dot completed-day" : d === u.currentDay ? "day-dot current-day" : "day-dot"}>{d}</div>)}</div></section>
      <section className="bottom-grid"><div className="dashboard-card"><div className="card-top"><div><span className="card-label">ACHIEVEMENTS</span><h2>Your badges</h2></div><span className="small-link">{dash.badges.filter((b) => b.unlocked).length} / {dash.badges.length} unlocked</span></div><div className="badge-grid">{dash.badges.map((b) => <Badge key={b.code} {...b} />)}</div></div><div className="dashboard-card"><div className="card-top"><div><span className="card-label">COMPETE</span><h2>Top builders</h2></div><span className="small-link">This week</span></div><div className="leaderboard">{dash.leaderboard.map((p, i) => <div className={`leader-row ${p.id === "7" ? "leader-you" : ""}`} key={p.id}><span className="leader-rank">#{i + 1}</span><span className="leader-avatar">{p.name.charAt(0).toUpperCase()}</span><div className="leader-info"><strong>{p.name}</strong><small>{p.track}</small></div><strong className="leader-xp">{p.xp} XP</strong></div>)}</div></div></section>
      <section className="edge-case-card"><div><span className="card-label">MISSED A DAY?</span><h2>One missed day doesn't erase your progress.</h2><p>Come back today, finish the mission and keep building. Your next streak starts with the next completed day.</p></div><a href="/day/12" className="outline-button">Get back on track →</a></section>
    </main></div>
  );
}

function Mission() {
  const [mission, setMission] = useState({ ...DEMO_MISSION, currentStep: 1, completed: false });
  const [proof, setProof] = useState(getProof);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const setStep = (index) => setMission((old) => ({ ...old, currentStep: index }));
  const updateProof = (key, value) => setProof((old) => ({ ...old, [key]: value }));
  const submitProof = (e) => {
    e.preventDefault();
    if (!proof.githubRepo.trim() || !proof.githubCommit.trim() || !proof.linkedin.trim()) {
      setMessage("Add your GitHub repository, GitHub commit and LinkedIn post links.");
      return;
    }
    localStorage.setItem("abt_proof", JSON.stringify(proof));
    setSubmitted(true);
    setMission((old) => ({ ...old, completed: true, currentStep: old.steps.length - 1 }));
    setMessage("Proof submitted! Your Day 12 build is complete. 🎉");
  };

  return <div className="site"><Navbar /><main className="mission-page">
    <div className="mission-page-header"><a href="/dashboard">← Back to dashboard</a><span>DAY {mission.day} / 60</span></div>
    <section className="mission-hero"><div><span className="eyebrow">TODAY'S BUILD · +{mission.xpReward} XP</span><h1>{mission.title}</h1><p>{mission.description}</p><div className="mission-meta-large"><span>⏱ {mission.durationMinutes} minutes</span><span>⚡ {mission.difficulty}</span><span>🤖 {mission.category}</span></div></div><div className="mission-reward"><span>REWARD</span><strong>+{mission.xpReward}</strong><small>XP</small></div></section>
    <section className="mission-workspace"><div className="workspace-main"><span className="card-label">YOUR GAME PLAN</span><h2>Build it in {mission.steps.length} steps.</h2><div className="mission-step-list">{mission.steps.map((s, i) => <button key={s} className={i <= mission.currentStep ? "mission-step step-done" : "mission-step"} onClick={() => setStep(i)}><span>{i < mission.currentStep ? "✓" : `0${i + 1}`}</span><strong>{s}</strong><small>{i <= mission.currentStep ? "Done" : "Start"}</small></button>)}</div></div>
      <aside className="workspace-side"><span className="card-label">PROOF CHECKLIST</span><h3>Ship evidence, not just code.</h3><ul><li>✓ Working project</li><li>✓ GitHub repository</li><li>✓ GitHub commit</li><li>✓ README / demo</li><li>✓ LinkedIn post</li></ul></aside>
    </section>
    <section className="dashboard-card proof-card"><div className="proof-heading"><div><span className="card-label">SUBMIT YOUR PROOF</span><h2>Make Day 12 count.</h2><p>Paste the public links a recruiter or reviewer can open to verify your work.</p></div><span className="proof-xp">+50 XP</span></div>
      <form className="proof-form" onSubmit={submitProof}>
        <label>GitHub repository URL<input type="url" placeholder="https://github.com/username/project" value={proof.githubRepo} onChange={(e) => updateProof("githubRepo", e.target.value)} /></label>
        <label>GitHub commit URL<input type="url" placeholder="https://github.com/username/project/commit/..." value={proof.githubCommit} onChange={(e) => updateProof("githubCommit", e.target.value)} /></label>
        <label>LinkedIn post URL<input type="url" placeholder="https://www.linkedin.com/posts/..." value={proof.linkedin} onChange={(e) => updateProof("linkedin", e.target.value)} /></label>
        <button className="mission-button" type="submit" disabled={saving}>{submitted ? "✓ Proof submitted · Day complete" : saving ? "Saving..." : "Submit proof & complete Day 12 →"}</button>
      </form>
      {message && <div className={submitted ? "proof-success" : "proof-message"}>{message}</div>}
    </section>
    <section className="recovery-note"><strong>Missed yesterday?</strong><span>No worries. Come back today and rebuild your streak from here.</span></section>
  </main><Footer /></div>;
}

function Feature({ icon, title, text }) { return <div className="feature-card"><div>{icon}</div><h3>{title}</h3><p>{text}</p></div>; }
function Journey({ number, title, text }) { return <div className="journey-card"><strong>{number}</strong><h3>{title}</h3><p>{text}</p></div>; }
function Stat({ icon, value, label }) { return <div className="stat-card"><span>{icon}</span><strong>{value}</strong><small>{label}</small></div>; }
function Badge({ emoji, name, unlocked }) { return <div className={`badge-item ${unlocked ? "badge-unlocked" : ""}`}><div>{unlocked ? emoji : "🔒"}</div><span>{name}</span></div>; }
function Footer() { return <footer className="footer"><div><strong>ABTalks</strong><p>Learn less. Build more.</p></div><div className="footer-links"><a href="/">Home</a><a href="/dashboard">Dashboard</a><a href="/day/12">Today's Build</a></div><span>© 2026 ABTalks</span></footer>; }

export default App;
