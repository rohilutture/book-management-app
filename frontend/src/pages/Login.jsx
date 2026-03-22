import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/booksapi.js";

export default function Login({ setAuth }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const res = await login({ email, password });
      setAuth({ loggedIn: true, userId: res.user_id, name: res.name });
      navigate("/");
    } catch (err) {
      setError("Invalid email or password. Please try again.");
      console.error(err);
    }
  }

  return (
    <div className="card">
      <div className="card-header">
        <div className="page-title">Login</div>
        <div className="subtitle">Sign in to manage your book collection</div>
      </div>

      <div className="card-body">
        <form className="form" onSubmit={handleSubmit}>
          {error && (
            <div className="notice" style={{ color: "#991b1b", borderColor: "#ef4444" }}>
              ❌ {error}
            </div>
          )}

          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </label>

          <button className="btn primary" type="submit">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}