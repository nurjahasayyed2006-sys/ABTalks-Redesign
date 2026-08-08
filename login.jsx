import { useState, useEffect } from "react";
import API from "../api/api";
import "./Auth.css";

const taglines = [
  "60 days. Zero excuses. Full send. 🔥",
  "Your GitHub called. It's still empty. 👀",
  "Stop scrolling. Start shipping. 🚀",
  "Built different? Prove it. 💪",
];

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [tagIndex, setTagIndex] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTagIndex((i) => (i + 1) % taglines.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await API.post("/auth/login", {
        email: email.trim(),
        password,
      });

      if (!res.data?.token) {
        throw new Error("Server did not return an authentication token.");
      }

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      window.location.href = "/dashboard";
    } catch (error) {
      console.error("Login error:", error);
      setMessage(
        error.response?.data?.error ||
          error.message ||
          "Unable to connect to the backend."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <a href="/" className="back-home">← back home</a>
        <div className="auth-badge">🔥 10k+ builders already in</div>
        <h1>🚀 ABTalks</h1>
        <h2>Welcome back, Builder</h2>
        <p className="auth-tagline">{taglines[tagIndex]}</p>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <div className="password-wrap">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span
              className="toggle-eye"
              onClick={() => setShowPassword((v) => !v)}
              role="button"
              tabIndex={0}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login →"}
          </button>
        </form>

        {message && <span className="auth-error">{message}</span>}

        <p className="switch-line">
          New here? <a href="/signup">Create account 🔥</a>
        </p>
      </div>
    </div>
  );
}

export default Login;
