import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCartWishlist } from "../contexts/CartWishlistContext";

function Navbar() {
  const [searchTerm, setSearchTerm] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const { cartItems, wishlistItems } = useCartWishlist();

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const wishlistCount = wishlistItems.length;

  // Search Products (on submit / Search button)
  function handleSearch(event) {
    event.preventDefault();

    const query = searchTerm.trim();

    if (query) {
      navigate(`/products?search=${encodeURIComponent(query)}`);
    } else {
      navigate("/products");
    }
  }

  // Live search while typing
  // replace: true -> typing does not fill the browser history with one entry per letter
  function handleSearchChange(event) {
    const value = event.target.value;
    setSearchTerm(value);

    if (value.trim() === "") {
      navigate("/products", { replace: true });
    } else {
      navigate(`/products?search=${encodeURIComponent(value)}`, {
        replace: true,
      });
    }
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  // Highlight the link of the page we are on
  const navLinkClass = ({ isActive }) =>
    "nav-link" + (isActive ? " active fw-bold" : "");

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark shadow-sm"
      style={{ backgroundColor: "#382B83" }}
    >
      <div className="container">
        {/* 1. Logo */}
        <Link className="navbar-brand me-2" to="/" onClick={closeMenu}>
          <img src="/top-10n.png" alt="Top-10 Logo" height="45" />
        </Link>

        {/* 2. Icons + hamburger (always visible).
            Desktop: shown on the far right (order-lg-3) */}
        <div className="d-flex align-items-center gap-3 ms-auto ms-lg-3 order-lg-3">
          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="text-white text-decoration-none position-relative d-inline-block lh-1"
            title="Wishlist"
            onClick={closeMenu}
          >
            <i className="bi bi-heart fs-5"></i>
            {wishlistCount > 0 && (
              <span
                className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                style={{ fontSize: "0.65rem" }}
              >
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="text-white text-decoration-none position-relative d-inline-block lh-1"
            title="Cart"
            onClick={closeMenu}
          >
            <i className="bi bi-cart3 fs-5"></i>
            {cartCount > 0 && (
              <span
                className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                style={{ fontSize: "0.65rem" }}
              >
                {cartCount}
              </span>
            )}
          </Link>

          {/* Profile */}
          <Link
            to="/profile"
            className="text-white text-decoration-none lh-1"
            title="My Profile"
            onClick={closeMenu}
          >
            <i className="bi bi-person-circle fs-5"></i>
          </Link>

          {/* Hamburger (hidden on large screens automatically) */}
          <button
            className="navbar-toggler border-0 px-1"
            type="button"
            aria-controls="navbarLinks"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>

        {/* 3. Search: full width on its own row on mobile, centered on desktop */}
        <form
          className="d-flex w-100 mt-2 mt-lg-0 mx-lg-auto order-lg-1"
          style={{ maxWidth: "560px" }}
          role="search"
          onSubmit={handleSearch}
        >
          <input
            className="form-control me-2"
            type="search"
            placeholder="Search products..."
            aria-label="Search"
            value={searchTerm}
            onChange={handleSearchChange}
          />

          <button className="btn btn-outline-light" type="submit">
            Search
          </button>
        </form>

        {/* 4. Page links: inside the hamburger menu on mobile */}
        <div
          id="navbarLinks"
          className={`collapse navbar-collapse flex-lg-grow-0 order-lg-2 ${
            menuOpen ? "show" : ""
          }`}
        >
          <ul className="navbar-nav ms-lg-3 mt-2 mt-lg-0">
            <li className="nav-item">
              <NavLink to="/" end className={navLinkClass} onClick={closeMenu}>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/products"
                className={navLinkClass}
                onClick={closeMenu}
              >
                Products
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;