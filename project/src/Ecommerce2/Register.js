import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  PersonOutlineIcon,
  EmailOutlinedIcon,
  LockOutlinedIcon,
  StorefrontIcon,
} from "./Icons";
import api from "./api";
import { useAuth } from "./context/AuthContext";

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { setUser, showToast } = useAuth();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      showToast("All fields are required", "error");
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.post("/register", form);
      if (res.data?.token && res.data?.user) {
        setUser(res.data.user, res.data.token);
        showToast("Registration successful! Welcome to ShopEasy!", "success");
        navigate("/");
      } else {
        showToast("Registration successful! Please login.", "success");
        navigate("/login");
      }
    } catch (err) {
      showToast(err.response?.data?.message || "Registration failed", "error");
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
              background: "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "24px",
              boxShadow: "0 14px 30px rgba(245, 158, 11, 0.28)",
            }}
          >
            <StorefrontIcon sx={{ fontSize: 60, color: "#ffffff" }} />
          </div>

          <h2 style={{ fontSize: "28px", fontWeight: 800, color: "#0f2a4a", marginBottom: "8px" }}>
            Join ShopEasy!
          </h2>
          <p style={{ color: "#475569", fontSize: "15px", maxWidth: "280px", lineHeight: 1.5 }}>
            Create your account and start shopping trending products today.
          </p>
        </div>

        <div className="auth-right">
          <h1 style={{ fontSize: "28px", fontWeight: 800, color: "#0f2a4a", marginBottom: "24px", textAlign: "center" }}>
            Create Account
          </h1>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <PersonOutlineIcon sx={{ color: "#64748b", fontSize: 20 }} />
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <EmailOutlinedIcon sx={{ color: "#64748b", fontSize: 20 }} />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <LockOutlinedIcon sx={{ color: "#64748b", fontSize: 20 }} />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn-orange w-full"
              style={{ padding: "13px", fontSize: "15.5px", marginTop: "6px", marginBottom: "18px" }}
              disabled={submitting}
            >
              {submitting ? "Creating Account..." : "Register"}
            </button>
          </form>

          <p style={{ textAlign: "center", fontSize: "14px", color: "#475569" }}>
            Already have an account?{" "}
            <Link to="/login" style={{ color: "#164688", fontWeight: 700 }}>
              Login
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default Register;
