import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { StarIcon, ArrowForwardIcon } from "./Icons";
import api, { formatPrice } from "./api";
import { useAuth } from "./context/AuthContext";

function formatReviewCount(count) {
  if (!count) return "120";
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  }
  return String(count);
}

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewAll, setViewAll] = useState(true);
  const [sort, setSort] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, refreshCounts, showToast } = useAuth();

  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";

  useEffect(() => {
    let active = true;
    setLoading(true);

    const params = {};
    if (search) params.search = search;
    if (category && category !== "All Categories") params.category = category;
    if (sort) params.sort = sort;

    api
      .get("/products", { params })
      .then((res) => {
        if (active) {
          setProducts(Array.isArray(res.data) ? res.data : []);
        }
      })
      .catch(() => {
        if (active) showToast("Unable to load products. Make sure backend is running.", "error");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [search, category, sort, showToast]);

  const handleAddToCart = async (productId) => {
    if (!user) {
      showToast("Please login to add items to cart", "info");
      navigate("/login");
      return;
    }

    try {
      await api.post("/cart", { productId, quantity: 1 });
      await refreshCounts();
      showToast("Added to Cart!", "success");
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to add to cart", "error");
    }
  };

  const isFiltered = Boolean(search || category || sort || viewAll);
  const displayedProducts = isFiltered ? products : products.slice(0, 4);

  const sectionHeading = search
    ? `Search results for "${search}"`
    : category
    ? `${category} Products`
    : viewAll
    ? "All Products"
    : "Trending Products";

  return (
    <main className="page-container">
      {!search && !category && (
        <section className="hero-banner">
          <div className="hero-content">
            <h1 className="hero-title">Big Savings This Season!</h1>
            <p className="hero-subtitle">Up to 70% OFF</p>
            <button
              type="button"
              className="hero-btn"
              onClick={() => {
                const el = document.getElementById("products-section");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Shop Now <ArrowForwardIcon fontSize="small" />
            </button>
          </div>

          <div className="hero-image-box">
            <img
              src="/images/headphones.jpg"
              alt="Featured Wireless Headphones"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
        </section>
      )}

      <section id="products-section">
        <div className="section-header">
          <h2 className="section-title">{sectionHeading}</h2>

          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              style={{
                padding: "7px 12px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                background: "#fff",
                fontSize: "13.5px",
                color: "#0f2a4a",
                fontFamily: "inherit",
                cursor: "pointer",
              }}
            >
              <option value="">Sort: Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>

            {(search || category) && (
              <button
                type="button"
                className="view-all-btn"
                onClick={() => {
                  setSearchParams({});
                  setViewAll(false);
                }}
              >
                Clear Filter
              </button>
            )}

            {!search && !category && products.length > 4 && (
              <button
                type="button"
                className="view-all-btn"
                onClick={() => setViewAll((v) => !v)}
              >
                {viewAll ? "Show Top 4" : "View All →"}
              </button>
            )}

            <button
              type="button"
              className="btn-navy"
              style={{ padding: "7px 14px", fontSize: "13px" }}
              onClick={() => navigate("/add-product")}
            >
              + Add Product
            </button>
          </div>
        </div>

        {loading ? (
          <div className="card-surface" style={{ textAlign: "center", padding: "48px" }}>
            Loading products...
          </div>
        ) : displayedProducts.length === 0 ? (
          <div className="card-surface" style={{ textAlign: "center", padding: "48px" }}>
            <p style={{ fontSize: "16px", color: "#64748b", marginBottom: "14px" }}>
              No products matched your search.
            </p>
            <button
              type="button"
              className="btn-navy"
              onClick={() => {
                setSearchParams({});
                setViewAll(true);
              }}
            >
              Browse All Products
            </button>
          </div>
        ) : (
          <div className="products-grid">
            {displayedProducts.map((item) => (
              <div className="product-card" key={item._id}>
                <div
                  className="product-card-img-wrap"
                  onClick={() => navigate(`/product/${item._id}`)}
                >
                  <img
                    src={item.image || "/images/headphones.jpg"}
                    alt={item.name}
                  />
                </div>

                <h3
                  className="product-card-title"
                  onClick={() => navigate(`/product/${item._id}`)}
                >
                  {item.name}
                </h3>

                <div className="product-card-price">{formatPrice(item.price)}</div>

                <div className="product-card-rating">
                  <StarIcon sx={{ fontSize: 16, color: "#f59e0b" }} />
                  <span style={{ fontWeight: 600, color: "#1e293b" }}>
                    {item.rating || 4.5}
                  </span>
                  <span>({formatReviewCount(item.reviewsCount)})</span>
                </div>

                <button
                  type="button"
                  className="btn-orange w-full"
                  disabled={item.stock < 1}
                  onClick={() => handleAddToCart(item._id)}
                >
                  {item.stock < 1 ? "Out of Stock" : "Add to Cart"}
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Home;
