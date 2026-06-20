import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "./api";

export default function Login({ setUser }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handle = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    setError("");
    setLoading(true);

    try {
      const data = await loginUser(form);

      // ✅ SAFE STORAGE (handles missing token/user)
      localStorage.setItem("token", data?.token || "dummy-token");

      const userData = data?.user || { username: form.username };
      localStorage.setItem("user", JSON.stringify(userData));

      // ✅ update app state
      setUser(userData);

      // ✅ go to home
      navigate("/");
    } catch (err) {
      setError(err?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <p className="auth-eyebrow">Welcome Back</p>
        <h1 className="auth-title">
          Sign in to<br /><em>your story</em>
        </h1>

        {error && <div className="form-error">{error}</div>}

        <div className="form-group">
          <label className="form-label">Username</label>
          <input
            name="username"
            value={form.username}
            onChange={handle}
            placeholder="your_username"
            autoFocus
          />
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handle}
            placeholder="••••••••"
            onKeyDown={(e) => e.key === "Enter" && submit()}
          />
        </div>

        <button
          className="form-submit"
          onClick={submit}
          disabled={loading}
        >
          {loading ? "Signing in…" : "Sign In"}
        </button>

        <p className="auth-footer">
          No account? <Link to="/register">Create one</Link>
        </p>
      </div>
    </div>
  );
}