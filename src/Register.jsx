import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "./api";

export default function Register() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    setError("");
    if (!form.username || !form.email || !form.password) {
      setError("All fields are required.");
      return;
    }
    setLoading(true);
    try {
      await registerUser(form);
      setSuccess("Account created! Redirecting to sign in…");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <p className="auth-eyebrow">New Here?</p>
        <h1 className="auth-title">Start your<br /><em>writing journey</em></h1>

        {error && <div className="form-error">{error}</div>}
        {success && <div className="form-success">{success}</div>}

        <div className="form-group">
          <label className="form-label">Username</label>
          <input name="username" value={form.username} onChange={handle} placeholder="how_you'll_be_known" autoFocus />
        </div>
        <div className="form-group">
          <label className="form-label">Email</label>
          <input name="email" type="email" value={form.email} onChange={handle} placeholder="you@example.com" />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input name="password" type="password" value={form.password} onChange={handle} placeholder="make it strong" onKeyDown={(e) => e.key === "Enter" && submit()} />
        </div>

        <button className="form-submit" onClick={submit} disabled={loading}>
          {loading ? "Creating account…" : "Create Account"}
        </button>

        <p className="auth-footer">
          Already have an account?{" "}
          <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
