import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { FavoriteIcon, FavoriteBorderIcon } from "./Icons";
import api, { formatPrice } from "./api";
import { useAuth } from "./context/AuthContext";

function Wishlist() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user, refreshCounts, showToast } = useAuth();

  const fetchWishlist = useCallback(async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    try {
      const res = await api.get("/wishlist");
      setRows(Array.isArray(res.data) ? res.data : []);
    } catch {
      showToast("Failed to load wishlist", "error");
    } finally {
      setLoading(false);
    }
  }, [user, showToast]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  const handleAddToCart = async (productId) => {
    try {
      await api.post("/cart", { productId, quantity: 1 });
      await refreshCounts();
      showToast("Added to Cart!", "success");
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to add to cart", "error");
    }
  };

  const handleRemove = async (rowId) => {
    try {
      await api.delete(`/wishlist/${rowId}`);
      await fetchWishlist();
      await refreshCounts();
      showToast("Removed from Wishlist", "info");
    } catch {
      showToast("Failed to remove item", "error");
    }
  };

  if (!user) {
    return (
      <main className="page-container">
        <div className="card-surface" style={{ textAlign: "center", padding: "56px 24px" }}>
          <FavoriteIcon sx={{ fontSize: 48, color: "#ef4444", mb: 1 }} />
          <h2 style={{ marginBottom: "8px", color: "#0f2a4a" }}>My Wishlist</h2>
          <p style={{ color: "#64748b", marginBottom: "20px" }}>
            Login to view your saved favorite products.
          </p>
          <button type="button" className="btn-navy" onClick={() => navigate("/login")}>
            Login Now
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="page-container">
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "22px" }}>
        <FavoriteIcon sx={{ fontSize: 28, color: "#ef4444" }} />
        <h1 style={{ fontSize: "26px", fontWeight: 800, color: "#0f2a4a" }}>My Wishlist</h1>
      </div>

      {loading ? (
        <div className="card-surface" style={{ textAlign: "center", padding: "48px" }}>
          Loading wishlist...
        </div>
      ) : rows.length === 0 ? (
        <div className="card-surface" style={{ textAlign: "center", padding: "56px 24px" }}>
          <p style={{ fontSize: "17px", color: "#64748b", marginBottom: "18px" }}>
            Your wishlist is empty. Save products you love!
          </p>
          <button type="button" className="btn-orange" onClick={() => navigate("/")}>
            Explore Products
          </button>
        </div>
      ) : (
        <div className="products-grid">
          {rows.map((row) => {
            const item = row.product;
            if (!item) return null;
            return (
              <div className="product-card" key={row._id}>
                <div
                  className="product-card-img-wrap"
                  onClick={() => navigate(`/product/${item._id}`)}
                >
                  <img src={item.image || "/images/headphones.jpg"} alt={item.name} />
                </div>

                <h3
                  className="product-card-title"
                  onClick={() => navigate(`/product/${item._id}`)}
                >
                  {item.name}
                </h3>

                <div className="product-card-price" style={{ marginBottom: "14px" }}>
                  {formatPrice(item.price)}
                </div>

                <button
                  type="button"
                  className="btn-orange w-full"
                  style={{ marginBottom: "8px" }}
                  onClick={() => handleAddToCart(item._id)}
                >
                  Add to Cart
                </button>

                <button
                  type="button"
                  className="btn-outline w-full"
                  onClick={() => handleRemove(row._id)}
                >
                  Remove <FavoriteBorderIcon sx={{ fontSize: 16 }} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}

export default Wishlist;
