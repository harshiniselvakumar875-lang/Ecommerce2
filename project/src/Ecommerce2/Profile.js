import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  PersonOutlineIcon,
  ReceiptLongOutlinedIcon,
  LocationOnOutlinedIcon,
  FavoriteBorderIcon,
  LogoutIcon,
  EditOutlinedIcon,
} from "./Icons";
import api from "./api";
import { useAuth } from "./context/AuthContext";

function Profile() {
  const { user, setUser, logout, showToast } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(user || {});
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || "",
    address: user?.address || "",
    phone: user?.phone || "",
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    api
      .get("/profile")
      .then((res) => {
        setProfile(res.data);
        setForm({
          name: res.data.name || "",
          address: res.data.address || "",
          phone: res.data.phone || "",
        });
      })
      .catch(() => {
        // Keep cached user info
      });
  }, [user]);

  if (!user) {
    return (
      <main className="page-container">
        <div className="card-surface" style={{ textAlign: "center", padding: "56px 24px" }}>
          <PersonOutlineIcon sx={{ fontSize: 48, color: "#0f2a4a", mb: 1 }} />
          <h2 style={{ marginBottom: "8px", color: "#0f2a4a" }}>My Profile</h2>
          <p style={{ color: "#64748b", marginBottom: "20px" }}>
            Please login to view or edit your profile details.
          </p>
          <button type="button" className="btn-navy" onClick={() => navigate("/login")}>
            Login Now
          </button>
        </div>
      </main>
    );
  }

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await api.put("/profile", form);
      const updated = res.data.user;
      setProfile(updated);
      setUser({ ...user, ...updated, id: updated._id || user.id });
      setEditing(false);
      showToast("Profile updated successfully!", "success");
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to update profile", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const initials = (profile.name || "U")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <main className="page-container">
      <div className="profile-layout">
        <aside className="profile-sidebar">
          <button type="button" className="profile-menu-btn active">
            <PersonOutlineIcon fontSize="small" /> My Profile
          </button>
          <button
            type="button"
            className="profile-menu-btn"
            onClick={() => navigate("/orders")}
          >
            <ReceiptLongOutlinedIcon fontSize="small" /> My Orders
          </button>
          <button
            type="button"
            className="profile-menu-btn"
            onClick={() => setEditing(true)}
          >
            <LocationOnOutlinedIcon fontSize="small" /> Address Book
          </button>
          <button
            type="button"
            className="profile-menu-btn"
            onClick={() => navigate("/wishlist")}
          >
            <FavoriteBorderIcon fontSize="small" /> Wishlist
          </button>
          <button
            type="button"
            className="profile-menu-btn"
            onClick={handleLogout}
          >
            <LogoutIcon fontSize="small" /> Logout
          </button>
        </aside>

        <section className="card-surface">
          <h1 style={{ fontSize: "24px", fontWeight: 800, color: "#0f2a4a", marginBottom: "24px" }}>
            My Profile
          </h1>

          <div style={{ display: "flex", alignItems: "center", gap: "18px", marginBottom: "24px" }}>
            <div
              style={{
                width: "76px",
                height: "76px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #164688 0%, #3b82f6 100%)",
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                fontWeight: 800,
                flexShrink: 0,
              }}
            >
              {initials}
            </div>
            <div>
              <h2 style={{ fontSize: "21px", fontWeight: 800, color: "#0f2a4a" }}>
                {profile.name}
              </h2>
              <p style={{ color: "#64748b", fontSize: "14.5px" }}>{profile.email}</p>
            </div>
          </div>

          {!editing ? (
            <>
              <div
                style={{
                  background: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  borderRadius: "12px",
                  padding: "18px 20px",
                  marginBottom: "20px",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                }}
              >
                <LocationOnOutlinedIcon sx={{ color: "#164688", mt: "2px" }} />
                <div>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#0f2a4a", marginBottom: "4px" }}>
                    Address
                  </h3>
                  <p style={{ color: "#475569", fontSize: "14.5px", lineHeight: 1.5 }}>
                    {profile.address || "No delivery address saved yet. Click Edit Profile to add one."}
                  </p>
                  {profile.phone && (
                    <p style={{ color: "#475569", fontSize: "14px", marginTop: "6px" }}>
                      Phone: <strong>{profile.phone}</strong>
                    </p>
                  )}
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <button
                  type="button"
                  className="btn-navy"
                  onClick={() => setEditing(true)}
                >
                  <EditOutlinedIcon fontSize="small" /> Edit Profile
                </button>
              </div>
            </>
          ) : (
            <form onSubmit={handleSave} style={{ maxWidth: "520px" }}>
              <label style={{ display: "block", fontWeight: 600, fontSize: "13.5px", marginBottom: "6px", color: "#334155" }}>
                Full Name
              </label>
              <div className="input-group">
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>

              <label style={{ display: "block", fontWeight: 600, fontSize: "13.5px", marginBottom: "6px", color: "#334155" }}>
                Phone Number
              </label>
              <div className="input-group">
                <input
                  type="tel"
                  placeholder="Enter phone number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>

              <label style={{ display: "block", fontWeight: 600, fontSize: "13.5px", marginBottom: "6px", color: "#334155" }}>
                Delivery Address
              </label>
              <textarea
                rows={3}
                placeholder="Enter your complete address"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  borderRadius: "8px",
                  border: "1.5px solid #cbd5e1",
                  fontSize: "14.5px",
                  fontFamily: "inherit",
                  marginBottom: "18px",
                }}
              />

              <div style={{ display: "flex", gap: "12px" }}>
                <button type="submit" className="btn-orange" disabled={saving}>
                  {saving ? "Saving..." : "Save Changes"}
                </button>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setEditing(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}

export default Profile;
