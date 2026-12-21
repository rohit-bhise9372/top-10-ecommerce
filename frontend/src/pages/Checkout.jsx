
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useCartWishlist } from "../contexts/CartWishlistContext";

function Checkout() {
  const { cartItems, clearCart } = useCartWishlist();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const selectedAddress = JSON.parse(
    localStorage.getItem("selectedAddress") || "null"
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  async function handlePlaceOrder() {
    if (cartItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    if (!selectedAddress) {
      toast.error("Please select a delivery address!");
      navigate("/addresses");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "https://top-10-ecommerce-backend.vercel.app/orders",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            items: cartItems,
            shippingAddress: selectedAddress,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to place order.");
      }

      const orderConfirmation = {
        items: cartItems,
        shippingAddress: selectedAddress,
        totalItems,
        totalAmount,
        orderId:
          data.order?._id || data.orderId || data._id || null,
        placedAt: new Date().toISOString(),
      };

      // Save confirmation details for the success page
      try {
        sessionStorage.setItem(
          "lastOrder",
          JSON.stringify(orderConfirmation)
        );
      } catch (storageError) {
        console.error("Unable to save order confirmation:", storageError);
      }

      clearCart();

      navigate("/order-success", {
        replace: true,
        state: { order: orderConfirmation },
      });
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  if (cartItems.length === 0) {
    return (
      <div className="container text-center py-5">
        <h3>Your cart is empty!</h3>
        <Link to="/products" className="btn btn-primary mt-3">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h2 className="mb-4">Checkout</h2>

      <div className="row g-4">
        <div className="col-md-7">
          <div className="card p-4 shadow-sm mb-4">
            <h5>Delivery Address</h5>

            {selectedAddress ? (
              <>
                <h6>{selectedAddress.fullName}</h6>
                <p className="mb-1">{selectedAddress.phone}</p>
                <p className="mb-1">{selectedAddress.addressLine}</p>
                <p className="mb-1">
                  {selectedAddress.city}, {selectedAddress.state}
                </p>
                <p className="mb-0">
                  {selectedAddress.pincode}, {selectedAddress.country}
                </p>

                <Link to="/addresses" className="btn btn-outline-primary mt-3">
                  Change Address
                </Link>
              </>
            ) : (
              <>
                <p>No delivery address selected.</p>
                <Link to="/addresses" className="btn btn-primary">
                  Select Address
                </Link>
              </>
            )}
          </div>

          <div className="card p-4 shadow-sm">
            <h5>Order Items</h5>

            {cartItems.map((item) => (
              <div
                key={item.id}
                className="d-flex align-items-center gap-3 border-bottom py-3"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: "75px",
                    height: "75px",
                    objectFit: "contain",
                  }}
                />

                <div>
                  <h6>{item.title}</h6>
                  <p className="mb-0">
                    ₹{item.price} × {item.quantity}
                  </p>
                </div>

                <strong className="ms-auto">
                  ₹{item.price * item.quantity}
                </strong>
              </div>
            ))}
          </div>
        </div>

        <div className="col-md-5">
          <div className="card p-4 shadow-sm">
            <h5>Order Summary</h5>

            <div className="d-flex justify-content-between mt-3">
              <span>Total Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="d-flex justify-content-between mt-2">
              <span>Subtotal</span>
              <span>₹{totalAmount}</span>
            </div>

            <div className="d-flex justify-content-between mt-2">
              <span>Delivery</span>
              <span className="text-success">Free</span>
            </div>

            <hr />

            <div className="d-flex justify-content-between">
              <strong>Total Amount</strong>
              <strong>₹{totalAmount}</strong>
            </div>

            <button
              className="btn btn-primary w-100 mt-4"
              onClick={handlePlaceOrder}
              disabled={loading || !selectedAddress}
            >
              {loading ? "Placing Order..." : "Place Order"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
