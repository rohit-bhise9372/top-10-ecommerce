
import { Link } from "react-router-dom";

function Footer() {
  return (
      <footer className=" text-white mt-5 pt-5 pb-3"
      style={{ backgroundColor: "#36363c" }}>
      <div className="container">
        <div className="row g-4">

          {/* Brand */}
          <div className="col-md-4">
            <h3 className="fw-bold text-warning">Top-10</h3>

            <p className="text-light">
              Discover the latest electronics, gadgets and
              accessories at one place.
            </p>

            <p className="text-light">
              Technology made simple.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4">
            <h5 className="fw-bold mb-3">Quick Links</h5>

            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="text-white text-decoration-none">
                  Home
                </Link>
              </li>

              <li className="mb-2">
                <Link to="/products" className="text-white text-decoration-none">
                  Products
                </Link>
              </li>

              <li className="mb-2">
                <Link to="/wishlist" className="text-white text-decoration-none">
                  Wishlist
                </Link>
              </li>

              <li className="mb-2">
                <Link to="/cart" className="text-white text-decoration-none">
                  Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-4">
            <h5 className="fw-bold mb-3">Customer Support</h5>

            <p className="mb-2">Contact Us</p>
            <p className="mb-2">Help & Support</p>
            <p className="mb-2">FAQs</p>
          </div>

        </div>

        <hr className="border-light opacity-25 mt-4" />

        <div className="text-center">
          <p className="mb-0 text-light">
            © 2026 Top-10. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
