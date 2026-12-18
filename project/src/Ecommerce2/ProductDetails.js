import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  StarIcon,
  CheckCircleIcon,
  FavoriteBorderIcon,
  FavoriteIcon,
  ArrowBackIcon,
} from "./Icons";
import api, { formatPrice } from "./api";
import { useAuth } from "./context/AuthContext";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, wishlistIds, refreshCounts, showToast } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImg, setSelectedImg] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  useEffect(() => {
    setLoading(true);
    api
      .get(`/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setSelectedImg(res.data.image || "/images/headphones.jpg");
      })
      .catch(() => {
        showToast("Product not found", "error");
      })
      .finally(() => setLoading(false));
  }, [id, showToast]);

  if (loading) {
    return (
      <div className="page-container">
        <div className="card-surface" style={{ textAlign: "center", padding: "48px" }}>
          Loading product details...
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="page-container">
        <div className="card-surface" style={{ textAlign: "center", padding: "48px" }}>
          <p style={{ marginBottom: "16px" }}>Product not found.</p>
          <button type="button" className="btn-navy" onClick={() => navigate("/")}>
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const galleryImages =
    product.images && product.images.length > 0
      ? product.images
      : [product.image || "/images/headphones.jpg"];

  const originalPrice =
    product.originalPrice && product.originalPrice > product.price
      ? product.originalPrice
      : Math.round(product.price * 1.4);

  const discountPct = Math.round(
    ((originalPrice - product.price) / originalPrice) * 100
  );

  const isInWishlist = wishlistIds.includes(product._id);

  const handleAddToCart = async () => {
    if (!user) {
      showToast("Please login to add items to cart", "info");
      navigate("/login");
      return;
    }

    try {
      await api.post("/cart", { productId: product._id, quantity });
      await refreshCounts();
      showToast("Added to Cart!", "success");
    } catch (err) {
      showToast(err.response?.data?.message || "Could not add to cart", "error");
    }
  };

  const handleToggleWishlist = async () => {
    if (!user) {
      showToast("Please login to save to wishlist", "info");
      navigate("/login");
      return;
    }

    try {
      if (isInWishlist) {
        await api.delete(`/wishlist/${product._id}`);
        showToast("Removed from Wishlist", "info");
      } else {
        await api.post("/wishlist", { productId: product._id });
        showToast("Added to Wishlist!", "success");
      }
      await refreshCounts();
    } catch (err) {
      showToast(err.response?.data?.message || "Wishlist update failed", "error");
    }
  };

  return (
    <main className="page-container">
      <button
        type="button"
        onClick={() => navigate(-1)}
        style={{
          background: "none",
          border: "none",
          color: "#164688",
          fontWeight: 600,
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          cursor: "pointer",
          marginBottom: "16px",
          fontSize: "14px",
        }}
      >
        <ArrowBackIcon fontSize="small" /> Back to Products
      </button>

      <div className="card-surface">
        <div className="details-grid">
          <div className="gallery-wrap">
            <div className="thumb-list">
              {galleryImages.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  className={`thumb-item ${selectedImg === imgUrl ? "active" : ""}`}
                  onClick={() => setSelectedImg(imgUrl)}
                >
                  <img src={imgUrl} alt={`${product.name} ${idx + 1}`} />
                </button>
              ))}
            </div>

            <div className="main-image-box">
              <img src={selectedImg || product.image} alt={product.name} />
            </div>
          </div>

          <div>
            <h1 style={{ fontSize: "28px", fontWeight: 800, color: "#0f2a4a", marginBottom: "8px" }}>
              {product.name}
            </h1>

            <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "10px" }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <StarIcon
                  key={star}
                  sx={{
                    fontSize: 18,
                    color: star <= Math.round(product.rating || 4.5) ? "#f59e0b" : "#cbd5e1",
                  }}
                />
              ))}
              <span style={{ fontWeight: 700, fontSize: "14px", marginLeft: "4px" }}>
                {product.rating || 4.5}
              </span>
              <span style={{ color: "#64748b", fontSize: "14px" }}>
                ({(product.reviewsCount || 120).toLocaleString("en-IN")} reviews)
              </span>
            </div>

            <div className="details-price-row">
              <span className="details-price">{formatPrice(product.price)}</span>
              <span className="details-mrp">{formatPrice(originalPrice)}</span>
              {discountPct > 0 && (
                <span className="discount-badge">{discountPct}% OFF</span>
              )}
            </div>

            <ul className="highlights-list">
              {(product.highlights && product.highlights.length > 0
                ? product.highlights
                : [
                    "Genuine ShopEasy Quality",
                    "Fast Nationwide Delivery",
                    "7-Day Easy Replacement",
                  ]
              ).map((feat, idx) => (
                <li key={idx}>
                  <CheckCircleIcon sx={{ fontSize: 18, color: "#16a34a" }} />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div
              style={{
                fontWeight: 700,
                fontSize: "14px",
                color: product.stock > 0 ? "#16a34a" : "#dc2626",
                marginBottom: "14px",
              }}
            >
              {product.stock > 0 ? `In Stock (${product.stock} available)` : "Out of Stock"}
            </div>

            <div style={{ marginBottom: "18px" }}>
              <div className="qty-stepper">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  -
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.min(product.stock || 1, q + 1))
                  }
                >
                  +
                </button>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <button
                type="button"
                className="btn-orange w-full"
                style={{ padding: "13px 20px", fontSize: "15.5px" }}
                disabled={product.stock < 1}
                onClick={handleAddToCart}
              >
                Add to Cart
              </button>

              <button
                type="button"
                className="btn-outline w-full"
                style={{ padding: "12px 20px", fontSize: "15px" }}
                onClick={handleToggleWishlist}
              >
                {isInWishlist ? (
                  <>
                    <FavoriteIcon sx={{ fontSize: 19, color: "#ef4444" }} />
                    Saved in Wishlist
                  </>
                ) : (
                  <>
                    <FavoriteBorderIcon sx={{ fontSize: 19, color: "#0f2a4a" }} />
                    Add to Wishlist
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="tabs-header">
          <button
            type="button"
            className={`tab-btn ${activeTab === "description" ? "active" : ""}`}
            onClick={() => setActiveTab("description")}
          >
            Description
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === "specifications" ? "active" : ""}`}
            onClick={() => setActiveTab("specifications")}
          >
            Specifications
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === "reviews" ? "active" : ""}`}
            onClick={() => setActiveTab("reviews")}
          >
            Reviews
          </button>
        </div>

        {activeTab === "description" && (
          <p style={{ color: "#334155", lineHeight: 1.7, fontSize: "15px" }}>
            {product.description ||
              `Experience top-tier quality with ${product.name}. Built for everyday performance and durability.`}
          </p>
        )}

        {activeTab === "specifications" && (
          <div style={{ display: "grid", gap: "10px", maxWidth: "560px" }}>
            {(product.specifications && product.specifications.length > 0
              ? product.specifications
              : [
                  { label: "Category", value: product.category || "General" },
                  { label: "Availability", value: product.stock > 0 ? "In Stock" : "Out of Stock" },
                ]
            ).map((spec, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "10px 14px",
                  background: "#f8fafc",
                  borderRadius: "8px",
                  fontSize: "14px",
                }}
              >
                <span style={{ fontWeight: 600, color: "#475569" }}>{spec.label}</span>
                <span style={{ fontWeight: 600, color: "#0f2a4a" }}>{spec.value}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === "reviews" && (
          <div style={{ display: "grid", gap: "14px" }}>
            {product.reviews && product.reviews.length > 0 ? (
              product.reviews.map((rev, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: "14px 16px",
                    borderRadius: "10px",
                    background: "#f8fafc",
                    border: "1px solid #e2e8f0",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                    <strong style={{ color: "#0f2a4a" }}>{rev.userName}</strong>
                    <span style={{ fontSize: "12.5px", color: "#64748b" }}>{rev.date}</span>
                  </div>
                  <div style={{ color: "#f59e0b", fontSize: "13px", marginBottom: "6px" }}>
                    {"★".repeat(rev.rating || 5)}
                  </div>
                  <p style={{ fontSize: "14px", color: "#334155" }}>{rev.comment}</p>
                </div>
              ))
            ) : (
              <p style={{ color: "#64748b", fontSize: "14.5px" }}>
                Rated {product.rating || 4.5}/5 by verified ShopEasy buyers.
              </p>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

export default ProductDetails;
