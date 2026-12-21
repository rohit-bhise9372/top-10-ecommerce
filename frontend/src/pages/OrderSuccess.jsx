
import { Link, useLocation } from "react-router-dom";

function OrderSuccess() {
  const location = useLocation();

  let savedOrder = null;

  try {
    savedOrder = JSON.parse(
      sessionStorage.getItem("lastOrder") || "null"
    );
  } catch {
    savedOrder = null;
  }

  const order = location.state?.order || savedOrder;

  if (!order) {
    return (
      <div className="container text-center py-5">
        <h3>No recent order found.</h3>
        <Link to="/products" className="btn btn-primary mt-3">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div
        className="card shadow-sm mx-auto p-4 p-md-5 text-center"
        style={{ maxWidth: "700px" }}
      >
        <div className="mb-3">
          <div
            className="rounded-circle bg-success bg-opacity-10 text-success d-flex align-items-center justify-content-center mx-auto"
            style={{ width: "85px", height: "85px", fontSize: "45px" }}
          >
            ✓
          </div>
        </div>

        <h2 className="text-success mb-3">
          Order Placed Successfully!
        </h2>

        <p className="text-muted">
          Thank you for shopping with Top-10.
          Your order has been placed successfully.
        </p>

        {order.orderId && (
          <p>
            <strong>Order ID:</strong> {order.orderId}
          </p>
        )}

        <hr />

        <div className="text-start">
          <h5 className="mb-3">Order Summary</h5>

          {order.items.map((item) => (
            <div
              key={item.id}
              className="d-flex justify-content-between border-bottom py-2 gap-3"
            >
              <span>
                {item.title} × {item.quantity}
              </span>
              <strong>₹{item.price * item.quantity}</strong>
            </div>
          ))}

          <div className="d-flex justify-content-between mt-3">
            <strong>Total Items</strong>
            <strong>{order.totalItems}</strong>
          </div>

          <div className="d-flex justify-content-between mt-2">
            <strong>Total Amount</strong>
            <strong>₹{order.totalAmount}</strong>
          </div>

          <hr />

          <h5>Delivery Address</h5>

          <p className="mb-1">{order.shippingAddress.fullName}</p>
          <p className="mb-1">{order.shippingAddress.phone}</p>
          <p className="mb-1">{order.shippingAddress.addressLine}</p>
          <p className="mb-0">
            {order.shippingAddress.city},{" "}
            {order.shippingAddress.state} -{" "}
            {order.shippingAddress.pincode}
          </p>
        </div>

        <div className="d-flex flex-column flex-sm-row justify-content-center gap-3 mt-4">
          <Link to="/products" className="btn btn-primary">
            Continue Shopping
          </Link>

          <Link to="/profile" className="btn btn-outline-primary">
            View Profile
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccess;
