
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors({
  origin:[`https://ecommerce-frontend-l9eu.vercel.app/`]
}));
app.use(express.json());

// MongoDB Connection
if (!process.env.MONGO_URI) {
  console.error("MongoDB Error: MONGO_URI is missing in backend/.env");
} else {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log("MongoDB Error:", err));
}


// PRODUCT MODEL
const Product = mongoose.model("Product", {
  name: String,
  price: Number,
  stock: Number,
  image: String
});


// ORDER MODEL
const Order = mongoose.model("Order", {
  customerName: String,
  productId: String,
  productName: String,
  quantity: Number,
  total: Number,
  status: {
    type: String,
    default: "Order Placed"
  }
});


// GET ALL PRODUCTS
app.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Unable to get products" });
  }
});


// ADD PRODUCT
app.post("/products", async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: "Product not added" });
  }
});


// UPDATE PRODUCT
app.put("/products/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Product update failed" });
  }
});


// DELETE PRODUCT
app.delete("/products/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ message: "Product delete failed" });
  }
});


// PLACE ORDER
app.post("/orders", async (req, res) => {
  try {
    const { customerName, productId, quantity } = req.body;

    if (
      !customerName ||
      !productId ||
      !Number.isInteger(Number(quantity)) ||
      Number(quantity) < 1
    ) {
      return res.status(400).json({
        message: "Enter valid order details"
      });
    }

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        message: "Invalid Product ID"
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    if (product.stock < Number(quantity)) {
      return res.status(400).json({
        message: "Insufficient stock"
      });
    }

    product.stock -= Number(quantity);
    await product.save();

    const order = new Order({
      customerName,
      productId,
      productName: product.name,
      quantity: Number(quantity),
      total: product.price * Number(quantity),
      status: "Order Placed"
    });

    await order.save();

    res.status(201).json(order);

  } catch (error) {
    res.status(500).json({
      message: "Order placement failed"
    });
  }
});


// GET ALL ORDERS
app.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find().sort({ _id: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Unable to get orders" });
  }
});


// TRACK ORDER BY ID
app.get("/orders/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid Order ID"
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    res.json(order);

  } catch (error) {
    res.status(500).json({ message: "Tracking failed" });
  }
});


// UPDATE ORDER STATUS
app.put("/orders/:id", async (req, res) => {
  try {
    const allowedStatus = [
      "Order Placed",
      "Packed",
      "Shipped",
      "Out for Delivery",
      "Delivered"
    ];

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid Order ID"
      });
    }

    if (!allowedStatus.includes(req.body.status)) {
      return res.status(400).json({
        message: "Invalid Status"
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    res.json({
      message: "Order Status Updated",
      order
    });

  } catch (error) {
    res.status(500).json({
      message: "Status update failed"
    });
  }
});


// START SERVER
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
