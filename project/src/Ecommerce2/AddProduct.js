import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowBackIcon } from "./Icons";
import api from "./api";
import { useAuth } from "./context/AuthContext";

const CATEGORIES = ["Electronics", "Fashion", "Home & Living", "Books", "More"];

function AddProduct() {
  const navigate = useNavigate();
  const { showToast } = useAuth();
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    name: "",
    price: "",
    originalPrice: "",
    category: "Electronics",
    stock: "20",
    rating: "4.5",
    image: "",
    description: "",
    highlightsText: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price) {
      showToast("Product name and price are required", "error");
      return;
    }

    setSaving(true);
    try {
      const highlights = form.highlightsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      await api.post("/products", {
        name: form.name.trim(),
        price: Number(form.price),
        originalPrice: form.originalPrice ? Number(form.originalPrice) : undefined,
        category: form.category,
        stock: Number(form.stock || 20),
        rating: Number(form.rating || 4.5),
        image: form.image.trim() || undefined,
        description: form.description.trim(),
        highlights,
      });

      showToast("Product saved to MongoDB!", "success");
      navigate("/");
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to save product", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="page-container">
      <button
        type="button"
        onClick={() => navigate("/")}
        style={{
          background: "none",
          border: "none",
          color: "#164688",
          fontWeight: 600,
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          cursor: "pointer",
          marginBottom: "16px",
          fontSize: "14px",
        }}
      >
        <ArrowBackIcon fontSize="small" /> Back to Products
      </button>

      <div className="card-surface" style={{ maxWidth: "680px", margin: "0 auto" }}>
        <h1 style={{ fontSize: "24px", fontWeight: 800, color: "#0f2a4a", marginBottom: "20px" }}>
          Add New Product (Saves to MongoDB)
        </h1>

        <form onSubmit={handleSubmit}>
          <label style={{ display: "block", fontWeight: 600, fontSize: "13.5px", marginBottom: "6px" }}>
            Product Name *
          </label>
          <div className="input-group">
            <input
              type="text"
              name="name"
              placeholder="e.g. Wireless Gaming Headset"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div>
              <label style={{ display: "block", fontWeight: 600, fontSize: "13.5px", marginBottom: "6px" }}>
                Selling Price (₹) *
              </label>
              <div className="input-group">
                <input
                  type="number"
                  name="price"
                  min="1"
                  placeholder="1999"
                  value={form.price}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div>
              <label style={{ display: "block", fontWeight: 600, fontSize: "13.5px", marginBottom: "6px" }}>
                MRP / Original Price (₹)
              </label>
              <div className="input-group">
                <input
                  type="number"
                  name="originalPrice"
                  min="1"
                  placeholder="3499"
                  value={form.originalPrice}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" }}>
            <div>
              <label style={{ display: "block", fontWeight: 600, fontSize: "13.5px", marginBottom: "6px" }}>
                Category
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                style={{
                  width: "100%",
                  height: "46px",
                  borderRadius: "8px",
                  border: "1.5px solid #cbd5e1",
                  padding: "0 12px",
                  fontSize: "14.5px",
                  marginBottom: "16px",
                  background: "#fff",
                  fontFamily: "inherit",
                }}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: "block", fontWeight: 600, fontSize: "13.5px", marginBottom: "6px" }}>
                Stock
              </label>
              <div className="input-group">
                <input
                  type="number"
                  name="stock"
                  min="0"
                  value={form.stock}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div>
              <label style={{ display: "block", fontWeight: 600, fontSize: "13.5px", marginBottom: "6px" }}>
                Rating
              </label>
              <div className="input-group">
                <input
                  type="number"
                  name="rating"
                  step="0.1"
                  min="1"
                  max="5"
                  value={form.rating}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <label style={{ display: "block", fontWeight: 600, fontSize: "13.5px", marginBottom: "6px" }}>
            Product Image URL
          </label>
          <div className="input-group">
            <input
              type="url"
              name="image"
              placeholder="https://images.unsplash.com/..."
              value={form.image}
              onChange={handleChange}
            />
          </div>

          <label style={{ display: "block", fontWeight: 600, fontSize: "13.5px", marginBottom: "6px" }}>
            Highlights (comma separated)
          </label>
          <div className="input-group">
            <input
              type="text"
              name="highlightsText"
              placeholder="Bluetooth 5.3, 40 Hrs Battery, Fast Charging"
              value={form.highlightsText}
              onChange={handleChange}
            />
          </div>

          <label style={{ display: "block", fontWeight: 600, fontSize: "13.5px", marginBottom: "6px" }}>
            Description
          </label>
          <textarea
            rows={3}
            name="description"
            placeholder="Describe the product features..."
            value={form.description}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "12px 14px",
              borderRadius: "8px",
              border: "1.5px solid #cbd5e1",
              fontSize: "14.5px",
              fontFamily: "inherit",
              marginBottom: "20px",
            }}
          />

          <button
            type="submit"
            className="btn-orange w-full"
            style={{ padding: "13px 20px", fontSize: "15.5px" }}
            disabled={saving}
          >
            {saving ? "Saving to MongoDB..." : "Save Product to MongoDB"}
          </button>
        </form>
      </div>
    </main>
  );
}

export default AddProduct;
