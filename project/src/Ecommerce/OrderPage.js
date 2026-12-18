import React, { useEffect, useState } from "react";
import { Container, Button } from "@mui/material";
import axios from "axios";

function OrderPage({ product, onSuccess }) {
  const [products, setProducts] = useState([]);
  const [selectedId, setSelectedId] = useState(product?._id || "");
  const [customerName, setCustomerName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [placedOrder, setPlacedOrder] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/products")
      .then((res) => setProducts(res.data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (product?._id) {
      setSelectedId(product._id);
      setPlacedOrder(null);
      setQuantity(1);
    }
  }, [product]);

  const activeProduct =
    products.find((item) => item._id === selectedId) ||
    (product && product._id === selectedId ? product : null);

  const handleProductChange = (id) => {
    setSelectedId(id);
    setPlacedOrder(null);
    setQuantity(1);
  };

  const submitOrder = async () => {
    if (!activeProduct) {
      alert("Please select a product");
      return;
    }

    if (!customerName.trim()) {
      alert("Enter your name");
      return;
    }

    if (quantity < 1 || quantity > activeProduct.stock) {
      alert("Enter valid quantity");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/orders", {
        customerName,
        productId: activeProduct._id,
        quantity: Number(quantity)
      });

      setPlacedOrder(res.data);
      alert("Order Placed Successfully!");
    } catch (error) {
      alert(error.response?.data?.message || "Order Failed");
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <div className="order-box">
        <h1>Place Your Order</h1>

        {!placedOrder && (
          <>
            <label htmlFor="order-product-select">Select Product</label>
            <select
              id="order-product-select"
              value={selectedId}
              onChange={(e) => handleProductChange(e.target.value)}
            >
              <option value="">-- Choose a product --</option>
              {products.map((item) => (
                <option
                  key={item._id}
                  value={item._id}
                  disabled={item.stock < 1}
                >
                  {item.name} - ₹{item.price} (Stock: {item.stock})
                </option>
              ))}
            </select>
          </>
        )}

        {!activeProduct ? (
          <p>Select a product above to place your order.</p>
        ) : (
          <>
            <img
              src={
                activeProduct.image ||
                "https://placehold.co/300x180?text=Product"
              }
              alt={activeProduct.name}
              width="200"
            />

            <h2>{activeProduct.name}</h2>

            <p>Product ID: {activeProduct._id}</p>
            <p>Price: ₹{activeProduct.price}</p>
            <p>Available Stock: {activeProduct.stock}</p>

            {!placedOrder ? (
              <>
                <input
                  type="text"
                  placeholder="Enter Your Name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />

                <input
                  type="number"
                  min="1"
                  max={activeProduct.stock}
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                />

                <h3>Total: ₹{activeProduct.price * quantity}</h3>

                <Button
                  variant="contained"
                  disabled={activeProduct.stock < 1}
                  onClick={submitOrder}
                >
                  Confirm Order
                </Button>
              </>
            ) : (
              <div>
                <h2>Order Successful!</h2>
                <p>Your Order ID:</p>

                <h3>{placedOrder._id}</h3>

                <Button
                  variant="contained"
                  onClick={() => onSuccess(placedOrder)}
                >
                  Track My Order
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </Container>
  );
}

export default OrderPage;
