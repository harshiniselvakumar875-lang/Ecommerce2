import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ShoppingCartCheckoutIcon,
  LocationOnIcon,
  PhoneIcon,
  ArrowForwardIcon,
} from "./Icons";
import api, { formatPrice } from "./api";
import { useAuth } from "./context/AuthContext";

function Checkout() {
  const { user, refreshCounts, showToast } = useAuth();
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);
  const [address, setAddress] = useState(user?.address || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    Promise.all([api.get("/cart"), api.get("/profile")])
      .then(([cartRes, profRes]) => {
        setCartItems(Array.isArray(cartRes.data) ? cartRes.data : []);
        if (profRes.data?.address && !address) setAddress(profRes.data.address);
        if (profRes.data?.phone && !phone) setPhone(profRes.data.phone);
      })
      .catch(() => {
        showToast("Unable to load checkout details", "error");
      })
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  if (!user) {
    return (
      <main className="page-container">
        <div className="card-surface" style={{ textAlign: "center", padding: "56px 24px" }}>
          <h2 style={{ marginBottom: "10px", color: "#0f2a4a" }}>Checkout</h2>
          <p style={{ color: "#64748b", marginBottom: "20px" }}>
            Please login to complete your order.
          </p>
          <button type="button" className="btn-navy" onClick={() => navigate("/login")}>
            Login Now
          </button>
        </div>
      </main>
    );
  }

  const total = cartItems.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,
    0
  );

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!address.trim() || !phone.trim()) {
      showToast("Please enter delivery address and phone number", "error");
      return;
    }

    setPlacing(true);
    try {
      await api.post("/orders", {
        address: address.trim(),
        phone: phone.trim(),
        paymentMethod,
      });
      await refreshCounts();
      showToast("Order Placed Successfully!", "success");
      navigate("/orders");
    } catch (err) {
      showToast(err.response?.data?.message || "Order failed", "error");
    } finally {
      setPlacing(false);
    }
  };

  return (
    <main className="page-container">
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "22px" }}>
        <ShoppingCartCheckoutIcon sx={{ fontSize: 28, color: "#0f2a4a" }} />
        <h1 style={{ fontSize: "26px", fontWeight: 800, color: "#0f2a4a" }}>Checkout</h1>
      </div>

      {loading ? (
        <div className="card-surface" style={{ textAlign: "center", padding: "48px" }}>
          Loading checkout...
        </div>
      ) : cartItems.length === 0 ? (
        <div className="card-surface" style={{ textAlign: "center", padding: "56px 24px" }}>
          <p style={{ fontSize: "17px", color: "#64748b", marginBottom: "18px" }}>
            Your cart is empty. Add items before checking out.
          </p>
          <button type="button" className="btn-orange" onClick={() => navigate("/")}>
            Browse Products
          </button>
        </div>
      ) : (
        <div className="two-col-layout">
          <form className="card-surface" onSubmit={handlePlaceOrder}>
            <h3
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "17px",
                fontWeight: 700,
                color: "#0f2a4a",
                marginBottom: "12px",
              }}
            >
              <LocationOnIcon sx={{ color: "#164688", fontSize: 20 }} />
              Delivery Address
            </h3>

            <textarea
              rows={3}
              placeholder="Enter your complete address (House No, Street, City, Pincode)..."
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "12px 14px",
                borderRadius: "8px",
                border: "1.5px solid #cbd5e1",
                fontSize: "14.5px",
                fontFamily: "inherit",
                marginBottom: "16px",
                resize: "vertical",
              }}
            />

            <h3
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "16px",
                fontWeight: 700,
                color: "#0f2a4a",
                marginBottom: "10px",
              }}
            >
              <PhoneIcon sx={{ color: "#164688", fontSize: 19 }} />
              Contact Number
            </h3>

            <div className="input-group" style={{ marginBottom: "22px" }}>
              <input
                type="tel"
                placeholder="Enter 10-digit mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <h3
              style={{
                fontSize: "17px",
                fontWeight: 700,
                color: "#0f2a4a",
                marginBottom: "12px",
              }}
            >
              Payment Method
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "24px" }}>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "12px 14px",
                  borderRadius: "10px",
                  border: paymentMethod === "COD" ? "2px solid #164688" : "1.5px solid #cbd5e1",
                  background: paymentMethod === "COD" ? "#f0f6ff" : "#fff",
                  cursor: "pointer",
                  fontWeight: 600,
                  fontSize: "14.5px",
                }}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="COD"
                  checked={paymentMethod === "COD"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                Cash on Delivery (COD)
              </label>

              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "12px 14px",
                  borderRadius: "10px",
                  border: paymentMethod === "UPI" ? "2px solid #164688" : "1.5px solid #cbd5e1",
                  background: paymentMethod === "UPI" ? "#f0f6ff" : "#fff",
                  cursor: "pointer",
                  fontWeight: 600,
                  fontSize: "14.5px",
                }}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="UPI"
                  checked={paymentMethod === "UPI"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                UPI (Google Pay, PhonePe, etc.)
              </label>
            </div>

            <button
              type="submit"
              className="btn-orange w-full"
              style={{ padding: "14px 20px", fontSize: "16px" }}
              disabled={placing}
            >
              {placing ? "Placing Order..." : "Place Order"}
              <ArrowForwardIcon fontSize="small" />
            </button>
          </form>

          <div className="summary-card">
            <h2 style={{ fontSize: "19px", fontWeight: 800, color: "#0f2a4a", marginBottom: "18px" }}>
              Order Summary
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "14px" }}>
              {cartItems.map((item) => {
                const p = item.product;
                if (!p) return null;
                return (
                  <div
                    key={item._id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "12px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <img
                        src={p.image || "/images/headphones.jpg"}
                        alt={p.name}
                        className="cart-thumb"
                        style={{ width: "54px", height: "54px" }}
                      />
                      <div>
                        <div style={{ fontSize: "14px", fontWeight: 700, color: "#0f2a4a" }}>
                          {p.name}
                        </div>
                        <div style={{ fontSize: "12.5px", color: "#64748b" }}>
                          Qty: {item.quantity}
                        </div>
                      </div>
                    </div>
                    <div style={{ fontWeight: 700, color: "#0f2a4a", fontSize: "15px" }}>
                      {formatPrice(p.price * item.quantity)}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span style={{ color: "#16a34a", fontWeight: 700 }}>Free</span>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Checkout;
