import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation, useSearchParams } from "react-router-dom";
import {
  ShoppingCartIcon,
  SearchIcon,
  FavoriteBorderIcon,
  ShoppingCartOutlinedIcon,
  LocalMallOutlinedIcon,
  AccountCircleOutlinedIcon,
  KeyboardArrowDownIcon,
} from "./Icons";
import { useAuth } from "./context/AuthContext";

const CATEGORIES = [
  "All Categories",
  "Electronics",
  "Fashion",
  "Home & Living",
  "Books",
  "More",
];

function Navbar() {
  const { user, cartCount, wishlistCount } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const [searchText, setSearchText] = useState(searchParams.get("search") || "");
  const activeCategory = searchParams.get("category") || "All Categories";

  useEffect(() => {
    setSearchText(searchParams.get("search") || "");
  }, [searchParams]);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchText.trim()) params.set("search", searchText.trim());
    if (activeCategory && activeCategory !== "All Categories") {
      params.set("category", activeCategory);
    }
    const qs = params.toString();
    navigate(qs ? `/?${qs}` : "/");
  };

  const handleCategoryClick = (cat) => {
    const params = new URLSearchParams();
    if (cat !== "All Categories") params.set("category", cat);
    if (searchText.trim()) params.set("search", searchText.trim());
    const qs = params.toString();
    navigate(qs ? `/?${qs}` : "/");
  };

  return (
    <header className="navbar-wrapper">
      <div className="navbar-top">
        <div className="navbar-top-inner">
          <Link to="/" className="brand-logo">
            <span className="brand-icon-badge">
              <ShoppingCartIcon fontSize="small" />
            </span>
            <span>ShopEasy</span>
          </Link>

          <form className="navbar-search" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search products..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <button type="submit" aria-label="Search">
              <SearchIcon fontSize="small" />
            </button>
          </form>

          <nav className="navbar-actions">
            <Link
              to="/wishlist"
              className={`nav-action-item ${
                location.pathname === "/wishlist" ? "active" : ""
              }`}
            >
              <FavoriteBorderIcon fontSize="small" />
              {wishlistCount > 0 && <span className="nav-badge">{wishlistCount}</span>}
              <span>Wishlist</span>
            </Link>

            <Link
              to="/cart"
              className={`nav-action-item ${
                location.pathname === "/cart" ? "active" : ""
              }`}
            >
              <ShoppingCartOutlinedIcon fontSize="small" />
              {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
              <span>Cart</span>
            </Link>

            <Link
              to="/orders"
              className={`nav-action-item ${
                location.pathname === "/orders" ? "active" : ""
              }`}
            >
              <LocalMallOutlinedIcon fontSize="small" />
              <span>Orders</span>
            </Link>

            <Link
              to={user ? "/profile" : "/login"}
              className={`nav-action-item ${
                location.pathname === "/profile" || location.pathname === "/login"
                  ? "active"
                  : ""
              }`}
            >
              <AccountCircleOutlinedIcon fontSize="small" />
              <span>{user ? user.name?.split(" ")[0] || "Profile" : "Login"}</span>
            </Link>
          </nav>
        </div>
      </div>

      <div className="navbar-sub">
        <div className="navbar-sub-inner">
          {CATEGORIES.map((cat) => {
            const isActive =
              location.pathname === "/" && activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryClick(cat)}
                className={`cat-link ${isActive ? "active" : ""}`}
              >
                {cat}
                {(cat === "All Categories" || cat === "More") && (
                  <KeyboardArrowDownIcon sx={{ fontSize: 16 }} />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
