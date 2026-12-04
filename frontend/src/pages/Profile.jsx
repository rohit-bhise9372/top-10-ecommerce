
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Profile() {
  const [addresses, setAddresses] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loadingAddresses, setLoadingAddresses] = useState(true);
  const [loadingOrders, setLoadingOrders] = useState(true);

  // Static user details
  const user = {
    name: "Rohit Bhise",
    email: "rohitbhise@gmail.com",
    phone: "000000000",
  };

  // Fetch saved addresses
  useEffect(() => {
    async function fetchAddresses() {
      try {
        const response = await fetch("https://top-10-ecommerce-backend.vercel.app/addresses");
        const data = await response.json();

        if (!response.ok) {
          throw new Error("Unable to fetch addresses");
        }

        setAddresses(data.addresses || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoadingAddresses(false);
      }
    }

    fetchAddresses();
  }, []);

  // Fetch order history
  useEffect(() => {
    async function fetchOrders() {
      try {
        const response = await fetch("https://top-10-ecommerce-backend.vercel.app/orders");
        const data = await response.json();

        if (!response.ok) {
          throw new Error("Unable to fetch orders");
        }

        setOrders(data.orders || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoadingOrders(false);
      }
    }

    fetchOrders();
  }, []);

  return (
    <div className="container py-5">
      <h2 className="mb-4">My Profile</h2>

      {/* Personal Details */}
      <div className="card shadow-sm p-4 mb-4">
        <h4 className="mb-3">Personal Details</h4>

        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p className="mb-0"><strong>Phone:</strong> {user.phone}</p>
      </div>

      {/* My Addresses */}
      <div className="card shadow-sm p-4 mb-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4 className="mb-0">My Addresses</h4>

          <Link to="/addresses" className="btn btn-primary btn-sm">
            Add New Address
          </Link>
        </div>

        {loadingAddresses ? (
          <p>Loading addresses...</p>
        ) : addresses.length === 0 ? (
          <p>No addresses found. Please add an address.</p>
        ) : (
          <div className="row g-3">
            {addresses.map((address) => (
              <div className="col-md-6" key={address._id}>
                <div className="border rounded p-3 h-100">
                  <h6>{address.fullName}</h6>
                  <p className="mb-1">{address.phone}</p>
                  <p className="mb-1">{address.addressLine}</p>
                  <p className="mb-1">
                    {address.city}, {address.state}
                  </p>
                  <p className="mb-0">
                    {address.pincode}, {address.country}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Order History */}
      <div className="card shadow-sm p-4">
        <h4 className="mb-3">Order History</h4>

        {loadingOrders ? (
          <p>Loading orders...</p>
        ) : orders.length === 0 ? (
          <p>No orders placed yet.</p>
        ) : (
          orders.map((order) => (
            <div className="border rounded p-3 mb-3" key={order._id}>
              <div className="d-flex justify-content-between flex-wrap">
                <div>
                  <h6>Order ID: {order._id}</h6>
                  <p className="mb-1">
                    Date: {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                  <p className="mb-1">
                    Status: <span className="text-success">{order.status}</span>
                  </p>
                </div>

                <div className="text-md-end">
                  <h6>Total: ₹{order.totalAmount}</h6>
                  <p className="mb-0">
                    Items: {order.totalItems}
                  </p>
                </div>
              </div>

              <hr />

              {order.items.map((item, index) => (
                <div
                  key={`${item.productId}-${index}`}
                  className="d-flex align-items-center gap-3 mb-3"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{
                      width: "60px",
                      height: "60px",
                      objectFit: "contain",
                    }}
                  />

                  <div>
                    <h6 className="mb-1">{item.title}</h6>
                    <p className="mb-0">
                      ₹{item.price} × {item.quantity}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Profile;
