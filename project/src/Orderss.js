import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Divider,
  FormControl,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import PersonIcon from "@mui/icons-material/Person";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import CheckIcon from "@mui/icons-material/Check";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import "./Orderss.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="224" height="192" viewBox="0 0 224 192">
      <rect width="224" height="192" fill="#e8f1ff"/>
      <rect x="72" y="56" width="80" height="64" rx="8" fill="#0e2b52" opacity="0.15"/>
      <text x="112" y="148" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" fill="#0e2b52">No Image</text>
    </svg>`
  );

function getActiveStep(rawStatus = "") {
  const status = rawStatus.toLowerCase();
  if (status.includes("delievered") || status.includes("delivered")) return 4;
  if (
    status.includes("out of delievery") ||
    status.includes("out of delivery") ||
    status.includes("out for delivery")
  ) {
    return 3;
  }
  if (status.includes("transit")) return 2;
  if (status.includes("shipped")) return 1;
  return 0;
}

function formatStatus(rawStatus = "") {
  return rawStatus
    .replace(/delievery/gi, "Delivery")
    .replace(/delievered/gi, "Delivered")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function mapBackendOrder(item) {
  const imageUrl =
    item["product-image"] && item["product-image"] !== "None"
      ? item["product-image"]
      : FALLBACK_IMAGE;

  return {
    orderId: String(item.orderId),
    id: `#${item.orderId}`,
    productName: item.productDetails || "Order Item",
    image: imageUrl,
    price: `₹${item.orderPrice}`,
    status: formatStatus(item.orderStatus || "Confirmed"),
    customer: {
      name: item.orderName || "-",
      contact: item.orderContact || "-",
      payment: formatStatus(item.orderPay || "-"),
    },
    locations: {
      current: item.orderLoc || "-",
      shippedFrom: item.shippedLoaction || "-",
      transit: item.TransitLocation || "-",
      deliveryPin: item.orderLoc || "-",
    },
    activeStep: getActiveStep(item.orderStatus),
    steps: [
      {
        label: "Confirmed",
        date: item.orderDate || "-",
        time: item.orderTime || "-",
        icon: "check",
      },
      {
        label: "Shipped",
        date: item.shippedDate || "-",
        time: item.shippedTime || "-",
        icon: "check",
      },
      {
        label: "In Transit",
        date: item.TransitDate || "-",
        time: item.TransitTime || "-",
        icon: "truck",
      },
      {
        label: "Out for Delivery",
        date: item.delieveredDate || "-",
        time: item.delieveredTime || "-",
        icon: "box",
      },
      {
        label: "Delivered",
        date: item.delieveredDate || "-",
        time: item.delieveredTime || "-",
        icon: "check",
      },
    ],
    timeline: [
      { title: "Ordered On", date: item.orderDate || "-", time: item.orderTime || "-" },
      { title: "Shipped On", date: item.shippedDate || "-", time: item.shippedTime || "-" },
      { title: "In Transit On", date: item.TransitDate || "-", time: item.TransitTime || "-" },
      { title: "Delivered On", date: item.delieveredDate || "-", time: item.delieveredTime || "-" },
    ],
  };
}

export default function Orderss() {
  const [orders, setOrders] = useState([]);
  const [selectedOrderId, setSelectedOrderId] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    axios
      .get(`${API_URL}/order`)
      .then((res) => {
        if (cancelled) return;
        const mapped = Array.isArray(res.data) ? res.data.map(mapBackendOrder) : [];
        setOrders(mapped);
        if (mapped.length > 0) {
          setSelectedOrderId((prev) =>
            mapped.some((o) => o.orderId === prev) ? prev : mapped[0].orderId
          );
        }
        setError("");
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err?.message || "Failed to load orders from backend.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const order = orders.find((o) => o.orderId === selectedOrderId) || orders[0];

  const renderStepIcon = (iconType) => {
    switch (iconType) {
      case "truck":
        return <LocalShippingIcon fontSize="small" />;
      case "box":
        return <Inventory2Icon fontSize="small" />;
      default:
        return <CheckIcon fontSize="small" />;
    }
  };

  return (
    <Box className="tracking-page">
      <Box className="tracking-container">
      
        <Box className="tracking-header">
          <Box className="tracking-header-left">
            <LocalShippingIcon className="tracking-header-icon" />
            <Box>
              <Typography variant="h5" className="tracking-header-title">
                Order Tracking
              </Typography>
              <Typography variant="body2" className="tracking-header-subtitle">
                Track your shipment details
              </Typography>
            </Box>
          </Box>
          <ShoppingBagIcon className="tracking-bag-icon" />
        </Box>

      
        <Box className="tracking-main-panel">
          {loading ? (
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 2, py: 6 }}>
              <CircularProgress size={24} />
              <Typography>Loading orders from backend...</Typography>
            </Box>
          ) : error ? (
            <Typography color="error" sx={{ py: 4, textAlign: "center" }}>
              {error} (Expected backend at {API_URL}/order)
            </Typography>
          ) : !order ? (
            <Typography sx={{ py: 4, textAlign: "center" }}>
              No orders found.
            </Typography>
          ) : (
            <>
              
              <Box className="order-selector-row">
                <Typography className="order-selector-label">Select Order:</Typography>
                <FormControl size="small">
                  <Select
                    value={order.orderId}
                    onChange={(e) => setSelectedOrderId(e.target.value)}
                    className="order-selector-dropdown"
                  >
                    {orders.map((item) => (
                      <MenuItem key={item.orderId} value={item.orderId}>
                        Order {item.id}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>
              <Card variant="outlined" className="tracking-card">
                <CardContent className="summary-grid">

                  <Box className="product-section">
                    <img
                      src={order.image}
                      alt={order.productName}
                      className="product-thumbnail"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = FALLBACK_IMAGE;
                      }}
                    />
                    <Box className="product-meta">
                      <Typography className="section-heading">
                        {order.productName}
                      </Typography>
                      <Typography className="muted-text">
                        Order ID: {order.id}
                      </Typography>
                      <Typography className="product-price">{order.price}</Typography>
                      <Chip label={order.status} size="small" className="status-chip" />
                    </Box>
                  </Box>

                  <Divider orientation="vertical" flexItem className="desktop-divider" />

                  
                  <Box className="info-column">
                    <Box className="column-header">
                      <PersonIcon className="navy-icon" />
                      <Typography className="section-heading">Customer Details</Typography>
                    </Box>
                    <Typography className="detail-line">
                      <span className="detail-label">Name:</span> {order.customer.name}
                    </Typography>
                    <Typography className="detail-line">
                      <span className="detail-label">Contact:</span> {order.customer.contact}
                    </Typography>
                    <Typography className="detail-line">
                      <span className="detail-label">Payment:</span> {order.customer.payment}
                    </Typography>
                  </Box>

                  <Divider orientation="vertical" flexItem className="desktop-divider" />

                  
                  <Box className="info-column">
                    <Box className="column-header">
                      <LocationOnIcon className="navy-icon" />
                      <Typography className="section-heading">Delivery Locations</Typography>
                    </Box>
                    <Typography className="detail-line">
                      <span className="detail-label">Current:</span> {order.locations.current}
                    </Typography>
                    <Typography className="detail-line">
                      <span className="detail-label">Shipped From:</span> {order.locations.shippedFrom}
                    </Typography>
                    <Typography className="detail-line">
                      <span className="detail-label">Transit:</span> {order.locations.transit}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>

              <Card variant="outlined" className="tracking-card">
                <CardContent>
                  <Box className="column-header progress-header">
                    <LocalShippingIcon className="navy-icon" />
                    <Typography className="section-heading">Shipment Progress</Typography>
                  </Box>

                  <Box className="stepper-wrapper">
                    <Box className="stepper-track">
                      <Box
                        className="stepper-track-fill"
                        style={{
                          width: `${(order.activeStep / (order.steps.length - 1)) * 100}%`,
                        }}
                      />
                    </Box>
                    {order.steps.map((step, index) => {
                      const isCompletedOrActive = index <= order.activeStep;
                      return (
                        <Box key={step.label} className="stepper-step">
                          <Box
                            className={`step-circle ${
                              isCompletedOrActive
                                ? "step-circle-active"
                                : "step-circle-inactive"
                            }`}
                          >
                            {renderStepIcon(step.icon)}
                          </Box>
                          <Typography className="step-title">{step.label}</Typography>
                          <Typography className="step-time">{step.date}</Typography>
                          <Typography className="step-time">{step.time}</Typography>
                        </Box>
                      );
                    })}
                  </Box>
                </CardContent>
              </Card>

              <Card variant="outlined" className="tracking-card">
                <CardContent>
                  <Box className="column-header info-header">
                    <CalendarTodayIcon className="navy-icon" />
                    <Typography className="section-heading">Shipment Information</Typography>
                  </Box>

                  <Box className="shipment-info-grid">
                    {order.timeline.map((item, id) => (
                      <Box
                        key={item.title}
                        className={`timeline-item ${
                          id < order.timeline.length - 1 ? "timeline-divider" : ""}`}
                      >
                        <Typography className="timeline-title">{item.title}</Typography>
                        <Typography className="timeline-value">{item.date}</Typography>
                        <Typography className="timeline-value">{item.time}</Typography>
                      </Box>
                    ))}

                    <Box className="delivery-location-box">
                      <LocationOnIcon className="delivery-pin-icon" />
                      <Box>
                        <Typography className="delivery-box-title">
                          Delivery Location
                        </Typography>
                        <Typography className="delivery-box-value">
                          {order.locations.deliveryPin}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </>
          )}
        </Box>
      </Box>
    </Box>
  );
}
