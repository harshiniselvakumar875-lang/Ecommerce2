import React from "react";
import { Routes, Route } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Navbar from "./Navbar";
import Home from "./Home";
import ProductDetails from "./ProductDetails";
import Cart from "./Cart";
import Wishlist from "./Wishlist";
import Login from "./Login";
import Register from "./Register";
import Checkout from "./Checkout";
import MyOrders from "./Myorders";
import Profile from "./Profile";
import AddProduct from "./AddProduct";
import "./App.css";

function ToastOverlay() {
  const { toast } = useAuth();
  if (!toast.open) return null;
  return <div className={`toast-banner toast-${toast.type}`}>{toast.message}</div>;
}

export default function App() {
  return (
    <AuthProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<MyOrders />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <ToastOverlay />
    </AuthProvider>
  );
}
