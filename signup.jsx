import { useState, useEffect } from "react";
import API from "../api/api";
import "./Auth.css";

const taglines = [
  "Your builder era starts now. 🚀",
  "10k+ students already shipping. Join in. 🔥",
  "Tutorials are optional. Proof isn't. 💪",
  "60 days from now, thank yourself. ⏳",
];

function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    college: "",
    track: "Web Warrior",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [tagIndex, setTagIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTagIndex((i) => (i + 1) % taglines.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const handleChange = (e) => {
    setForm((old) => ({ ...old, [e.target.name]: e.target.value }));
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await API.post("/auth/signup", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      window.location.href = "/dashboard";
    } catch (error) {
      setMessage(error.response?.data?.error || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <a href="/" className="back-home">← back home</a>
        <div className="auth-badge">🎓 Join the builder squad</div>
        <h1>🚀 ABTalks</h1>
        <h2>Create your account</h2>
        <p className="auth-tagline">{taglines[tagIndex]}</p>

        <form onSubmit={handleSignup}>
          <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} required />
          <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />

          <div className="password-wrap">
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              minLength={6}
              required
            />
            <span className="toggle-eye" onClick={() => setShowPassword((v) => !v)} role="button" tabIndex={0}>
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

          <input name="college" placeholder="College" value={form.college} onChange={handleChange} />

          <select name="track" value={form.track} onChange={handleChange}>
            <option>Web Warrior</option>
            <option>AI Explorer</option>
            <option>Data Detective</option>
            <option>Cyber Guardian</option>
          </select>

          <button disabled={loading}>
            {loading ? "Creating account..." : "Start Building 🔥"}
          </button>
        </form>

        {message && <span className="auth-error">{message}</span>}

        <p className="switch-line">
          Already building? <a href="/login">Login instead</a>
        </p>
      </div>
    </div>
  );
}

export default Signup;
