
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

function Address() {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [selectedAddressId, setSelectedAddressId] = useState("");

  const initialFormData = {
    fullName: "",
    phone: "",
    addressLine: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
  };

  const [formData, setFormData] = useState(initialFormData);

  // Fetch all addresses
  const fetchAddresses = async () => {
    try {
      const response = await fetch("https://top-10-ecommerce-backend.vercel.app/addresses");

      if (!response.ok) {
        throw new Error("Failed to fetch addresses");
      }

      const data = await response.json();
      const fetchedAddresses = data.addresses || [];

      setAddresses(fetchedAddresses);

      // Preserve previously selected address
      const savedAddress = localStorage.getItem("selectedAddress");

      const savedAddressData = savedAddress
        ? JSON.parse(savedAddress)
        : null;

      const existingAddress = fetchedAddresses.find(
        (address) => address._id === savedAddressData?._id
      );

      if (existingAddress) {
        setSelectedAddressId(existingAddress._id);
        localStorage.setItem(
          "selectedAddress",
          JSON.stringify(existingAddress)
        );
      } else {
        const defaultAddress = fetchedAddresses.find(
          (address) => address.isDefault
        );

        const addressToSelect =
          defaultAddress || fetchedAddresses[0];

        if (addressToSelect) {
          setSelectedAddressId(addressToSelect._id);
          localStorage.setItem(
            "selectedAddress",
            JSON.stringify(addressToSelect)
          );
        } else {
          setSelectedAddressId("");
          localStorage.removeItem("selectedAddress");
        }
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  // Handle input changes
const handleChange = (event) => {
  const { name, value } = event.target;

  // Phone: only 10 digits
  if (name === "phone") {
    if (!/^\d*$/.test(value)) return;
    if (value.length > 10) return;
  }

  // Pincode: only 6 digits
  if (name === "pincode") {
    if (!/^\d*$/.test(value)) return;
    if (value.length > 6) return;
  }

  setFormData((previousData) => ({
    ...previousData,
    [name]: value,
  }));
};

  // Edit address
  const handleEdit = (address) => {
    setEditingId(address._id);

    setFormData({
      fullName: address.fullName,
      phone: address.phone,
      addressLine: address.addressLine,
      city: address.city,
      state: address.state,
      pincode: address.pincode,
      country: address.country,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Cancel editing
  const handleCancel = () => {
    setEditingId(null);
    setFormData(initialFormData);
  };

  // Add or update address
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!/^\d{10}$/.test(formData.phone)) {
  toast.error("Phone number must contain exactly 10 digits.");
  return;
}

if (!/^\d{6}$/.test(formData.pincode)) {
  toast.error("Pincode must contain exactly 6 digits.");
  return;
}



    try {
      const url = editingId
        ? `https://top-10-ecommerce-backend.vercel.app/addresses/${editingId}`
        : "https://top-10-ecommerce-backend.vercel.app/addresses";

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      toast.success(
        editingId
          ? "Address updated successfully!"
          : "Address added successfully!"
      );

      setEditingId(null);
      setFormData(initialFormData);

      await fetchAddresses();
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Delete address
  const handleDelete = async (addressId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this address?"
    );

    if (!confirmDelete) return;

       

    try {
      const response = await fetch(
        `https://top-10-ecommerce-backend.vercel.app/addresses/${addressId}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete address");
      }

      toast.success("Address deleted successfully!");

      if (selectedAddressId === addressId) {
        localStorage.removeItem("selectedAddress");
        setSelectedAddressId("");
      }

      if (editingId === addressId) {
        handleCancel();
      }

      await fetchAddresses();
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Select delivery address
  const handleSelectAddress = (address) => {
    setSelectedAddressId(address._id);

    localStorage.setItem(
      "selectedAddress",
      JSON.stringify(address)
    );

    toast.success("Delivery address selected!");
  };

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">My Addresses</h2>

      {/* Address Form */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h4 className="mb-3">
            {editingId ? "Edit Address" : "Add New Address"}
          </h4>

          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Phone Number</label>
               <input
  type="text"
  inputMode="numeric"
  maxLength={10}
  className="form-control"
  name="phone"
  value={formData.phone}
  onChange={handleChange}
  placeholder="Enter 10 digit phone number"
  required
/>
              </div>

              <div className="col-12 mb-3">
                <label className="form-label">Address</label>
                <input
                  type="text"
                  className="form-control"
                  name="addressLine"
                  value={formData.addressLine}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">City</label>
                <input
                  type="text"
                  className="form-control"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">State</label>
                <input
                  type="text"
                  className="form-control"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Pincode</label>
                <input
  type="text"
  inputMode="numeric"
  maxLength={6}
  className="form-control"
  name="pincode"
  value={formData.pincode}
  onChange={handleChange}
  placeholder="Enter 6 digit pincode"
  required
/>
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Country</label>
                <input
                  type="text"
                  className="form-control"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary">
              {editingId ? "Update Address" : "Add Address"}
            </button>

            {editingId && (
              <button
                type="button"
                className="btn btn-secondary ms-2"
                onClick={handleCancel}
              >
                Cancel
              </button>
            )}
          </form>
        </div>
      </div>

      {/* Saved Addresses */}
      <h4 className="mb-3">Saved Addresses</h4>

      {loading && (
        <p className="text-center">Loading addresses...</p>
      )}

      {!loading && addresses.length === 0 && (
        <p className="text-center">No addresses found.</p>
      )}

      <div className="row">
        {addresses.map((address) => (
          <div className="col-md-6 mb-3" key={address._id}>
            <div
              className={`card shadow-sm h-100 ${
                selectedAddressId === address._id
                  ? "border-success border-2"
                  : ""
              }`}
            >
              <div className="card-body">
                <h5>{address.fullName}</h5>

                <p className="mb-1">{address.phone}</p>
                <p className="mb-1">{address.addressLine}</p>
                <p className="mb-1">
                  {address.city}, {address.state}
                </p>
                <p className="mb-2">
                  {address.pincode}, {address.country}
                </p>

                {address.isDefault && (
                  <span className="badge bg-success mb-2">
                    Default Address
                  </span>
                )}

                <div className="d-flex gap-2 mt-2 flex-wrap">
                  <button
                    type="button"
                    className={`btn btn-sm ${
                      selectedAddressId === address._id
                        ? "btn-success"
                        : "btn-outline-success"
                    }`}
                    onClick={() => handleSelectAddress(address)}
                  >
                    {selectedAddressId === address._id
                      ? "Selected"
                      : "Select Address"}
                  </button>

                  <button
                    type="button"
                    className="btn btn-outline-primary btn-sm"
                    onClick={() => handleEdit(address)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => handleDelete(address._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Address;
