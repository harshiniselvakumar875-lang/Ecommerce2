
import React, { useState } from "react";
import { Container, Button } from "@mui/material";
import axios from "axios";

const steps = [
  "Order Placed",
  "Packed",
  "Shipped",
  "Out for Delivery",
  "Delivered"
];

function Tracker({ initialOrderId = "" }) {
  const [orderId, setOrderId] = useState(initialOrderId);
  const [order, setOrder] = useState(null);

  const searchOrder = async () => {
    if (!orderId.trim()) {
      alert("Please enter Order ID");
      return;
    }

    try {
      const res = await axios.get(
        `http://localhost:5000/orders/${orderId.trim()}`
      );

      setOrder(res.data);

    } catch (error) {
      setOrder(null);
      alert("Order Not Found. Check your Order ID.");
    }
  };

  const activeStep = order
    ? steps.indexOf(order.status)
    : -1;

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <div className="tracker-box">

        <h1>Track Your Order</h1>

        <input
          type="text"
          placeholder="Enter Your Order ID"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
        />

        <Button
          variant="contained"
          onClick={searchOrder}
        >
          Track Order
        </Button>

        {order && (
          <div>
            <h2>Order Details</h2>

            <p>Order ID: {order._id}</p>
            <p>Customer: {order.customerName}</p>
            <p>Product: {order.productName}</p>
            <p>Quantity: {order.quantity}</p>
            <p>Total: ₹{order.total}</p>
            <h3>Current Status: {order.status}</h3>

            <h3>Order Progress</h3>

            {steps.map((step, index) => (
              <div className="step" key={step}>
                <span className={
                  index <= activeStep ? "circle active" : "circle"
                }>
                  {index + 1}
                </span>

                <span>{step}</span>
              </div>
            ))}
          </div>
        )}

      </div>
    </Container>
  );
}

export default Tracker;
