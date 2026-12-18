import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  EmailOutlinedIcon,
  LockOutlinedIcon,
  ShoppingCartIcon,
} from "./Icons";
import api from "./api";
import { useAuth } from "./context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { setUser, showToast } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      showToast("Please enter email and password", "error");
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.post("/login", { email, password });
      setUser(res.data.user, res.data.token);
      showToast("Login successful!", "success");
      navigate("/");
    } catch (err) {
      showToast(err.response?.data?.message || "Invalid Email or Password", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page-container">
      <div className="auth-split-card">
        <div className="auth-left">
          <div
            style={{
              width: "120px",
              height: "120px",
              borderRadius: "28px",
              background: "linear-gradient(135deg, #164688 0%, #2563eb 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "24px",
              boxShadow: "0 14px 30px rgba(22, 70, 136, 0.25)",
              position: "relative",
            }}
          >
            <ShoppingCartIcon sx={{ fontSize: 60, color: "#ffffff" }} />
            <span
              style={{
                position: "absolute",
                top: "-8px",
                right: "-8px",
                width: "34px",
                height: "34px",
                borderRadius: "50%",
                background: "#f59e0b",
                border: "3px solid #e5effd",
              }}
            />
          </div>

          <h2 style={{ fontSize: "28px", fontWeight: 800, color: "#0f2a4a", marginBottom: "8px" }}>
            Welcome Back!
          </h2>
          <p style={{ color: "#475569", fontSize: "15px", maxWidth: "280px", lineHeight: 1.5 }}>
            Login to continue your shopping journey with ShopEasy.
          </p>
        </div>

        <div className="auth-right">
          <h1 style={{ fontSize: "28px", fontWeight: 800, color: "#0f2a4a", marginBottom: "24px", textAlign: "center" }}>
            Login
          </h1>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <EmailOutlinedIcon sx={{ color: "#64748b", fontSize: 20 }} />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <LockOutlinedIcon sx={{ color: "#64748b", fontSize: 20 }} />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "22px",
                fontSize: "13.5px",
              }}
            >
              <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", color: "#475569" }}>
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                Remember Me
              </label>

              <button
                type="button"
                onClick={() => showToast("Contact support or register a new account", "info")}
                style={{
                  background: "none",
                  border: "none",
                  color: "#164688",
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                Forgot Password?
              </button>
            </div>

            <button
              type="submit"
              className="btn-navy w-full"
              style={{ padding: "13px", fontSize: "15.5px", marginBottom: "18px" }}
              disabled={submitting}
            >
              {submitting ? "Logging in..." : "Login"}
            </button>
          </form>

          <p style={{ textAlign: "center", fontSize: "14px", color: "#475569" }}>
            Don&apos;t have an account?{" "}
            <Link to="/register" style={{ color: "#164688", fontWeight: 700 }}>
              Register
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default Login;
