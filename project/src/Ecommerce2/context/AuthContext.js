import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import api from "../api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("shopeasy_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [wishlistIds, setWishlistIds] = useState([]);
  const [toast, setToast] = useState({ open: false, message: "", type: "success" });

  const showToast = useCallback((message, type = "success") => {
    setToast({ open: true, message, type });
  }, []);

  useEffect(() => {
    if (!toast.open) return;
    const timer = setTimeout(() => {
      setToast((prev) => ({ ...prev, open: false }));
    }, 3000);
    return () => clearTimeout(timer);
  }, [toast.open]);

  const saveAuth = useCallback((userData, token) => {
    if (token) {
      localStorage.setItem("shopeasy_token", token);
    }
    if (userData) {
      const normalized = { ...userData, id: userData.id || userData._id };
      localStorage.setItem("shopeasy_user", JSON.stringify(normalized));
      setUser(normalized);
    } else if (userData === null) {
      localStorage.removeItem("shopeasy_token");
      localStorage.removeItem("shopeasy_user");
      setUser(null);
      setCartCount(0);
      setWishlistCount(0);
      setWishlistIds([]);
    }
  }, []);

  const refreshCounts = useCallback(async () => {
    const token = localStorage.getItem("shopeasy_token");
    if (!token) {
      setCartCount(0);
      setWishlistCount(0);
      setWishlistIds([]);
      return;
    }

    try {
      const [cartRes, wishRes] = await Promise.all([
        api.get("/cart"),
        api.get("/wishlist"),
      ]);
      const cartItems = Array.isArray(cartRes.data) ? cartRes.data : [];
      const totalItems = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
      setCartCount(totalItems);

      const wishItems = Array.isArray(wishRes.data) ? wishRes.data : [];
      setWishlistCount(wishItems.length);
      setWishlistIds(wishItems.map((w) => w.product?._id || w.product));
    } catch (err) {
      if (err.response?.status === 401) {
        saveAuth(null);
      }
    }
  }, [saveAuth]);

  useEffect(() => {
    const token = localStorage.getItem("shopeasy_token");
    if (token && !user) {
      api
        .get("/profile")
        .then((res) => saveAuth(res.data))
        .catch(() => saveAuth(null));
    }
  }, [user, saveAuth]);

  useEffect(() => {
    refreshCounts();
  }, [user, refreshCounts]);

  const logout = useCallback(() => {
    saveAuth(null);
    showToast("Logged out successfully", "info");
  }, [saveAuth, showToast]);

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser: saveAuth,
        logout,
        cartCount,
        wishlistCount,
        wishlistIds,
        refreshCounts,
        toast,
        showToast,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
