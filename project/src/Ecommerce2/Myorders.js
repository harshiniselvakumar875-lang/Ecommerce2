import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Inventory2OutlinedIcon, CheckIcon } from "./Icons";
import api, { formatPrice } from "./api";
import { useAuth } from "./context/AuthContext";

const TRACK_STEPS = ["Confirmed", "Shipped", "Out for Delivery", "Delivered"];

function getStepIndex(status) {
  const normalized = (status || "").toLowerCase();
  if (normalized === "delivered") return 3;
  if (normalized === "out for delivery" || normalized === "in delivery") return 2;
  if (normalized === "shipped" || normalized === "in transit" || normalized === "packed") return 1;
  return 0;
}

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user, showToast } = useAuth();

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    api
      .get("/orders")
      .then((res) => setOrders(Array.isArray(res.data) ? res.data : []))
      .catch(() => showToast("Failed to load orders", "error"))
      .finally(() => setLoading(false));
  }, [user, showToast]);

  if (!user) {
    return (
      <main className="page-container">
        <div className="card-surface" style={{ textAlign: "center", padding: "56px 24px" }}>
          <Inventory2OutlinedIcon sx={{ fontSize: 48, color: "#0f2a4a", mb: 1 }} />
          <h2 style={{ marginBottom: "8px", color: "#0f2a4a" }}>My Orders</h2>
          <p style={{ color: "#64748b", marginBottom: "20px" }}>
            Login to track your orders and delivery status.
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
        <Inventory2OutlinedIcon sx={{ fontSize: 28, color: "#d97706" }} />
        <h1 style={{ fontSize: "26px", fontWeight: 800, color: "#0f2a4a" }}>My Orders</h1>
      </div>

      {loading ? (
        <div className="card-surface" style={{ textAlign: "center", padding: "48px" }}>
          Loading orders...
        </div>
      ) : orders.length === 0 ? (
        <div className="card-surface" style={{ textAlign: "center", padding: "56px 24px" }}>
          <p style={{ fontSize: "17px", color: "#64748b", marginBottom: "18px" }}>
            You haven&apos;t placed any orders yet.
          </p>
          <button type="button" className="btn-orange" onClick={() => navigate("/")}>
            Start Shopping
          </button>
        </div>
      ) : (
        <div>
          {orders.map((order) => {
            const firstItem = order.items?.[0];
            const stepIdx = getStepIndex(order.status);
            const isDelivered = stepIdx === 3;
            const displayOrderNum =
              order.orderNumber || order._id?.slice(-4).toUpperCase();
            const formattedDate = order.createdAt
              ? new Date(order.createdAt).toLocaleString("en-US", {
                  month: "short",
                  day: "2-digit",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : "";

            return (
              <div className="order-card" key={order._id}>
                <div className="order-header">
                  <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                    <img
                      src={firstItem?.image || "/images/headphones.jpg"}
                      alt={firstItem?.name || "Order item"}
                      className="cart-thumb"
                    />
                    <div>
                      <h3 style={{ fontSize: "17px", fontWeight: 800, color: "#0f2a4a" }}>
                        Order #{displayOrderNum}
                      </h3>
                      <div style={{ fontSize: "13px", color: "#64748b", margin: "3px 0" }}>
                        {formattedDate}
                        {order.items?.length > 1
                          ? ` • ${order.items.length} items`
                          : firstItem?.name
                          ? ` • ${firstItem.name} (x${firstItem.quantity})`
                          : ""}
                      </div>
                      <div style={{ fontSize: "15.5px", fontWeight: 800, color: "#0f2a4a" }}>
                        Total: {formatPrice(order.totalAmount)}
                      </div>
                    </div>
                  </div>

                  <span
                    className={`status-pill ${
                      isDelivered ? "status-delivered" : "status-transit"
                    }`}
                  >
                    {order.status || "Confirmed"}
                  </span>
                </div>

                <div className="tracker-steps">
                  {TRACK_STEPS.map((label, idx) => {
                    const completed = idx <= stepIdx;
                    const stepClass = completed
                      ? isDelivered
                        ? "done"
                        : "active-blue"
                      : "";
                    return (
                      <div key={label} className={`tracker-step ${stepClass}`}>
                        <div className="tracker-dot">
                          {completed && <CheckIcon sx={{ fontSize: 15 }} />}
                        </div>
                        <span className="tracker-label">{label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}

export default MyOrders;
