
import { useState } from "react";
import {
  Link,
  useParams,
  useLocation,
} from "react-router-dom";
import products from "../data/products";
import { useCartWishlist } from "../contexts/CartWishlistContext";
import { toast } from "react-toastify";
import { MAX_PRODUCT_QUANTITY } from "../contexts/CartWishlistContext";

function ProductDetails() {
  const { productId } = useParams();

  // Get previous filters from Products page
  const location = useLocation();
  const savedFilters = location.state?.filters;

  const [quantity, setQuantity] = useState(1);

  const { addToCart, addToWishlist } = useCartWishlist();

  const product = products.find(
    (item) => item.id === Number(productId)
  );

  if (!product) {
    return (
      <div className="container text-center mt-5">
        <h2 className="fw-bold">Product Not Found!</h2>

        <Link
          to="/products"
          state={{ filters: savedFilters }}
          className="btn btn-primary mt-3"
        >
          Back to Products
        </Link>
      </div>
    );
  }

function handleIncrease() {
  if (quantity >= MAX_PRODUCT_QUANTITY) {
    toast.error("Maximum quantity allowed is 10!");
    return;
  }

  setQuantity((previousQuantity) => previousQuantity + 1);
  toast.success("Quantity increased successfully!");
}

function handleDecrease() {
  if (quantity <= 1) {
    toast.error("Minimum quantity is 1!");
    return;
  }

  setQuantity((previousQuantity) => previousQuantity - 1);
  toast.success("Quantity decreased successfully!");
}

function handleAddToCart() {
  const added = addToCart(product, quantity);

  if (added) {
    toast.success("Product added to cart!");
  } else {
    toast.error("You can add maximum 10 units of this product to cart!");
  }
}

  function handleAddToWishlist() {
    addToWishlist(product);
    toast.success("Product added to wishlist!");
  }

  return (
    <div className="container my-5">
      <div className="card border-0 shadow-sm p-3 p-md-4">
        <div className="row align-items-center g-4">

          {/* Product Image */}
          <div className="col-md-6 text-center">
            <div className="bg-white rounded p-3">
              <img
                src={product.image}
                alt={product.title}
                className="img-fluid"
                style={{
                  height: "400px",
                  width: "100%",
                  objectFit: "contain",
                }}
              />
            </div>
          </div>

          {/* Product Information */}
          <div className="col-md-6">
            <span className="badge bg-primary mb-3 px-3 py-2">
              {product.subCategory}
            </span>

            <h2 className="fw-bold mb-3">
              {product.title}
            </h2>

            <h3 className="fw-bold text-primary mb-3">
              ₹{product.price}
            </h3>

            <p className="mb-2">
              <span className="fw-bold">Category:</span>{" "}
              {product.category}
            </p>

            <p className="mb-3">
              <span className="fw-bold">Subcategory:</span>{" "}
              {product.subCategory}
            </p>

            <p className="mb-3">
              <span className="text-warning">★</span>{" "}
              <strong>{product.rating.rate} / 5</strong>

              <span className="text-muted ms-2">
                ({product.rating.count} reviews)
              </span>
            </p>

            <hr />

            <h5 className="fw-bold mb-3">
              Product Description
            </h5>

            <p className="text-secondary lh-lg">
              {product.description}
            </p>

            {/* Quantity Selector */}
            <div className="mb-4">
              <h6 className="fw-bold mb-3">Quantity</h6>

              <div className="d-flex align-items-center gap-3">
<button
  className="btn btn-outline-secondary"
  onClick={handleDecrease}
>
  -
</button>

                <h5 className="mb-0">{quantity}</h5>

                <button
                  className="btn btn-outline-secondary"
                  onClick={handleIncrease}
                >
                  +
                </button>
              </div>
            </div>

            {/* Cart and Wishlist Buttons */}
            <div className="d-flex flex-wrap gap-2 mt-4">
              <button
                className="btn btn-primary px-4 py-2 fw-semibold"
                onClick={handleAddToCart}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-outline-primary px-4 py-2 fw-semibold"
                onClick={handleAddToWishlist}
              >
                ♡ Add to Wishlist
              </button>
            </div>

            {/* Back to Products */}
            <Link
              to="/products"
              state={{ filters: savedFilters }}
              className="btn btn-link mt-4 ps-0 text-decoration-none fw-semibold"
            >
              ← Back to Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
