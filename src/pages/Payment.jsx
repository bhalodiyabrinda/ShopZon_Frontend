import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import CheckoutStepper from "../components/CheckoutStepper";
import toast from "react-hot-toast";
import ProductBill from "../components/ProductBill";
import { PlaceOrder } from "../api/placeorder";

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();

  const [selectedMethod, setSelectedMethod] = useState("cod");

  // address
  const address =
    location.state?.address || JSON.parse(localStorage.getItem("address"));

  // CART
  const cart =
    location.state?.cart || JSON.parse(localStorage.getItem("cart")) || [];

  // PROMO
  const selectedPromo =
    location.state?.selectedPromo ||
    JSON.parse(localStorage.getItem("promo")) ||
    null;

  // CALCULATE TOTAL
  const calculateTotal = () => {
    const totalPrice = cart.reduce(
      (acc, item) => acc + item.price * (item.qty || item.quantity || 1),
      0,
    );

    const platformFee = 7;
    const deliveryCharges = totalPrice < 200 ? 30 : 0;
    const discount = selectedPromo ? selectedPromo.discount : 0;

    return totalPrice + platformFee + deliveryCharges - discount;
  };

  const baseTotal = calculateTotal();

  //  online
  const getFinalAmount = () => {
    let total = baseTotal;

    if (selectedMethod === "online") {
      total -= 0;
    }

    return total;
  };

  //  PLACE ORDER
  const handlePlaceOrder = async () => {
    if (cart.length === 0) {
      return toast.error("Cart is empty");
    }

    const userId = localStorage.getItem("userId");

    if (!userId) {
      toast.error("User not logged in");
      return navigate("/login");
    }

    if (!address) {
      return toast.error("Address missing");
    }

    const invalidItem = cart.find((item) => !item._id);
    if (invalidItem) {
      toast.error("Invalid product in cart");
      return;
    }

    try {
      const orderData = {
        userId,

        items: cart.map((item) => ({
          _id: item._id,
          name: item.name,
          price: item.price,
          image: item.image,
          category: item.category,
          quantity: item.qty || item.quantity || 1,
        })),

        amount: getFinalAmount(),

        address,

        paymentMethod: selectedMethod,
        paymentStatus: selectedMethod === "cod" ? "pending" : "paid",

        promoCode: selectedPromo?.promoCode || null,
      };

      const res = await PlaceOrder(orderData);

      if (res) {
        toast.success(res.message || "Order Placed Successfully");

        localStorage.removeItem("cart");
        localStorage.removeItem("promo");

        navigate("/order-list");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Internal Server Error");
    }
  };

  return (
    <div className="min-h-screen p-2 bg-gray-100">
      <CheckoutStepper />

      <div className="grid max-w-6xl grid-cols-1 gap-6 mx-auto md:grid-cols-3 mt-4">
        {/* LEFT */}
        <div className="md:col-span-2">
          <h2 className="text-xl font-semibold mb-4">Select Payment Method</h2>

          <div className="p-6 bg-white rounded-lg shadow space-y-4">
            {/* COD */}
            <div
              onClick={() => setSelectedMethod("cod")}
              className={`flex justify-between items-center p-5 border rounded-xl cursor-pointer ${
                selectedMethod === "cod"
                  ? "border-indigo-500 bg-white shadow"
                  : "bg-gray-50"
              }`}
            >
              <div className="flex gap-4 items-center">
                <h3 className="font-semibold text-lg">₹{baseTotal}</h3>
                <span>Cash on Delivery 💵</span>
              </div>

              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  selectedMethod === "cod"
                    ? "border-indigo-500 bg-indigo-500"
                    : "border-gray-400"
                }`}
              >
                {selectedMethod === "cod" && (
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                )}
              </div>
            </div>

            {/* ONLINE */}
            <div
              onClick={() => setSelectedMethod("online")}
              className={`p-5 border rounded-xl cursor-pointer ${
                selectedMethod === "online"
                  ? "border-indigo-500 bg-white shadow"
                  : "bg-gray-50"
              }`}
            >
              <div className="flex justify-between items-center">
                <div className="flex gap-4 items-center">
                  <h3 className="font-semibold text-lg">₹{getFinalAmount()}</h3>
                  <span>Pay Online ⚡</span>
                </div>

                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    selectedMethod === "online"
                      ? "border-indigo-500 bg-indigo-500"
                      : "border-gray-400"
                  }`}
                >
                  {selectedMethod === "online" && (
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  )}
                </div>
              </div>

              <p className="mt-2 text-green-600 text-sm">
                💳 Extra discount with bank offers
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="mt-11">
          <div className="p-3 bg-white rounded-lg shadow">
            <ProductBill
              cart={cart}
              selectedPromo={selectedPromo}
              showOnlyTotal={true}
            />

            <button
              type="button"
              onClick={handlePlaceOrder}
              className="w-full py-3 mt-4 bg-indigo-600 text-white rounded-md cursor-pointer"
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payment;
