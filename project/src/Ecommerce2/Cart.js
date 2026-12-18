import React, { useEffect, useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingCartIcon,
  DeleteOutlineIcon,
  LockOutlinedIcon,
  ArrowBackIcon,
  ArrowForwardIcon,
} from "./Icons";
import api, { formatPrice } from "./api";
import { useAuth } from "./context/AuthContext";

function Cart() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user, refreshCounts, showToast } = useAuth();

  const fetchCart = useCallback(async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    try {
      const res = await api.get("/cart");
      setItems(Array.isArray(res.data) ? res.data : []);
    } catch {
      showToast("Failed to load cart", "error");
    } finally {
      setLoading(false);
    }
  }, [user, showToast]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const updateQty = async (cartItemId, newQty) => {
    if (newQty < 1 || newQty > 10) return;
    try {
      await api.put(`/cart/${cartItemId}`, { quantity: newQty });
      await fetchCart();
      await refreshCounts();
    } catch (err) {
      showToast(err.response?.data?.message || "Unable to update quantity", "error");
    }
  };

  const removeItem = async (cartItemId) => {
    try {
      await api.delete(`/cart/${cartItemId}`);
      await fetchCart();
      await refreshCounts();
      showToast("Item removed from cart", "info");
    } catch {
      showToast("Failed to remove item", "error");
    }
  };

  if (!user) {
    return (
      <main className="page-container">
        <div className="card-surface" style={{ textAlign: "center", padding: "56px 24px" }}>
          <ShoppingCartIcon sx={{ fontSize: 48, color: "#0f2a4a", mb: 1 }} />
          <h2 style={{ marginBottom: "8px", color: "#0f2a4a" }}>Your Cart is Waiting</h2>
          <p style={{ color: "#64748b", marginBottom: "20px" }}>
            Login to view and manage your cart items.
          </p>
          <button type="button" className="btn-navy" onClick={() => navigate("/login")}>
            Login Now
          </button>
        </div>
      </main>
    );
  }

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,
    0
  );

  return (
    <main className="page-container">
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "22px" }}>
        <ShoppingCartIcon sx={{ fontSize: 28, color: "#0f2a4a" }} />
        <h1 style={{ fontSize: "26px", fontWeight: 800, color: "#0f2a4a" }}>
          Your Cart ({totalCount} {totalCount === 1 ? "item" : "items"})
        </h1>
      </div>

      {loading ? (
        <div className="card-surface" style={{ textAlign: "center", padding: "48px" }}>
          Loading cart...
        </div>
      ) : items.length === 0 ? (
        <div className="card-surface" style={{ textAlign: "center", padding: "56px 24px" }}>
          <p style={{ fontSize: "17px", color: "#64748b", marginBottom: "18px" }}>
            Your shopping cart is currently empty.
          </p>
          <button type="button" className="btn-orange" onClick={() => navigate("/")}>
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="two-col-layout">
          <div>
            {items.map((item) => {
              const p = item.product;
              if (!p) return null;
              return (
                <div className="cart-item-card" key={item._id}>
                  <div className="cart-item-left">
                    <img
                      src={p.image || "/images/headphones.jpg"}
                      alt={p.name}
                      className="cart-thumb"
                      style={{ cursor: "pointer" }}
                      onClick={() => navigate(`/product/${p._id}`)}
                    />
                    <div>
                      <h3
                        style={{
                          fontSize: "16px",
                          fontWeight: 700,
                          color: "#0f2a4a",
                          marginBottom: "4px",
                          cursor: "pointer",
                        }}
                        onClick={() => navigate(`/product/${p._id}`)}
                      >
                        {p.name}
                      </h3>
                      <div style={{ color: "#475569", fontWeight: 600, fontSize: "14.5px" }}>
                        {formatPrice(p.price)}
                      </div>
                    </div>
                  </div>

                  <div className="qty-stepper">
                    <button
                      type="button"
                      onClick={() => updateQty(item._id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQty(item._id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(item._id)}
                    aria-label="Remove item"
                    style={{
                      background: "none",
                      border: "none",
                      color: "#ef4444",
                      cursor: "pointer",
                      padding: "6px",
                    }}
                  >
                    <DeleteOutlineIcon />
                  </button>

                  <div
                    style={{
                      minWidth: "85px",
                      textAlign: "right",
                      fontWeight: 800,
                      fontSize: "16px",
                      color: "#0f2a4a",
                    }}
                  >
                    {formatPrice(p.price * item.quantity)}
                  </div>
                </div>
              );
            })}

            <Link
              to="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                color: "#164688",
                fontWeight: 600,
                fontSize: "14.5px",
                marginTop: "8px",
              }}
            >
              <ArrowBackIcon fontSize="small" /> Continue Shopping
            </Link>
          </div>

          <div className="summary-card">
            <h2 style={{ fontSize: "19px", fontWeight: 800, color: "#0f2a4a", marginBottom: "18px" }}>
              Order Summary
            </h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <span style={{ fontWeight: 700, color: "#0f2a4a" }}>{formatPrice(subtotal)}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span style={{ fontWeight: 700, color: "#16a34a" }}>Free</span>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>

            <button
              type="button"
              className="btn-orange w-full"
              style={{ padding: "13px 18px", fontSize: "15.5px" }}
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout <ArrowForwardIcon fontSize="small" />
            </button>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "6px",
                marginTop: "14px",
                color: "#64748b",
                fontSize: "13px",
              }}
            >
              <LockOutlinedIcon sx={{ fontSize: 16 }} /> Secure Checkout
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Cart;
