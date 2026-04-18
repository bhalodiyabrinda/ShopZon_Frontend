import { useLocation, useNavigate } from "react-router-dom";
import CheckoutStepper from "../components/CheckoutStepper";
import ProductBill from "../components/ProductBill";
import PromoCode from "../components/PromoCode";
import React, { useState } from "react";
import toast from "react-hot-toast";

function SelectAddress() {
  const location = useLocation();
  const navigate = useNavigate();

  const cart =
    location.state?.cart || JSON.parse(localStorage.getItem("cart")) || [];

  const [selectedPromo, setSelectedPromo] = useState(null);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    state: "",
    country: "",
    phoneNumber: "",
    zipCode: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleOrder = () => {
    if (!form.firstName || !form.address || !form.phoneNumber) {
      return toast.error("Please fill required fields");
    }

    navigate("/payment", {
      state: {
        cart,
        selectedPromo,
        address: form,
      },
    });
  };

  return (
    <div className="min-h-screen p-2 bg-gray-100">
      <CheckoutStepper />

      <div className="grid max-w-6xl grid-cols-1 gap-6 mx-auto md:grid-cols-3 mt-4">
        {/* LEFT */}
        <div className="md:col-span-2">
          <h2 className="text-xl font-semibold p-3">Select Delivery Address</h2>

          <div className="p-6 bg-white rounded-lg shadow grid gap-4 md:grid-cols-2">
            <div>
              <label>First Name</label>
              <input
                name="firstName"
                placeholder="First Name"
                onChange={handleChange}
                className="w-full mt-1 bg-gray-200 rounded-md px-4 py-2"
              />
            </div>

            <div>
              <label>Last Name</label>
              <input
                name="lastName"
                placeholder="Last Name"
                onChange={handleChange}
                className="w-full mt-1 bg-gray-200 rounded-md px-4 py-2"
              />
            </div>

            <div>
              <label>Email</label>
              <input
                name="email"
                placeholder="Email"
                onChange={handleChange}
                className="w-full mt-1 bg-gray-200 rounded-md px-4 py-2"
              />
            </div>

            <div>
              <label>Phone Number</label>
              <input
                name="phoneNumber"
                placeholder="Phone"
                onChange={handleChange}
                className="w-full mt-1 bg-gray-200 rounded-md px-4 py-2"
              />
            </div>

            <div className="md:col-span-2">
              <label>Address</label>
              <textarea
                name="address"
                placeholder="Address"
                onChange={handleChange}
                className="input w-full mt-1 bg-gray-200 rounded-md px-4 py-2"
              />
            </div>

            <div>
              <label>City</label>
              <input
                name="city"
                placeholder="City"
                onChange={handleChange}
                className="w-full mt-1 bg-gray-200 rounded-md px-4 py-2"
              />
            </div>

            <div>
              <label>Pincod Number</label>
              <input
                name="zipCode"
                placeholder="Pincode Number"
                onChange={handleChange}
                className="w-full mt-1 bg-gray-200 rounded-md px-4 py-2"
              />
            </div>

            <div>
              <label>State</label>
              <input
                name="state"
                placeholder="State"
                onChange={handleChange}
                className="w-full mt-1 bg-gray-200 rounded-md px-4 py-2"
              />
            </div>

            <div>
              <label>Country</label>
              <input
                name="country"
                placeholder="Country"
                onChange={handleChange}
                className="w-full mt-1 bg-gray-200 rounded-md px-4 py-2"
              />
            </div>

            <div className="md:col-span-2">
              <button
                onClick={handleOrder}
                className="w-full bg-indigo-600 hover:bg-indigo-800 text-white py-3 rounded-md cursor-pointer"
              >
                Continue
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="">
          <PromoCode
            selectedPromo={selectedPromo}
            setSelectedPromo={setSelectedPromo}
          />
          <ProductBill cart={cart} selectedPromo={selectedPromo} />
        </div>
      </div>
    </div>
  );
}

export default SelectAddress;
