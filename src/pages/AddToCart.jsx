
/* eslint-disable react-hooks/set-state-in-effect */
import React, { useEffect, useState } from "react";
import { TrashIcon } from "@heroicons/react/24/outline";
import CheckoutStepper from "../components/CheckoutStepper";
import PromoCode from "../components/PromoCode";
import ProductBill from "../components/ProductBill";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function CartPage() {
  const [cart, setCart] = useState([]);
  const [selectedPromo, setSelectedPromo] = useState(null);
  const navigate = useNavigate();

  // LOAD CART
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];

    const updated = data.map((item) => ({
      ...item,
      qty: item.qty || 1,
    }));

    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));

    window.dispatchEvent(new Event("cartUpdated"));
  }, []);

  // REMOVE
  const removeItem = (index) => {
    const updated = [...cart];
    updated.splice(index, 1);

    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));

    //  notify navbar
    window.dispatchEvent(new Event("cartUpdated"));
  };

  // INCREASE
  const increaseQty = (index) => {
    const updated = [...cart];
    updated[index].qty += 1;

    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));

    window.dispatchEvent(new Event("cartUpdated"));
  };

  // DECREASE
  const decreaseQty = (index) => {
    const updated = [...cart];

    if (updated[index].qty === 1) {
      updated.splice(index, 1);
    } else {
      updated[index].qty -= 1;
    }

    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));

    window.dispatchEvent(new Event("cartUpdated"));
  };

  const handleContinue = () => {
    if (cart.length === 0) {
      return toast.error("Cart is empty");
    }

    navigate("/address", {
      state: { cart, selectedPromo },
    });
  };

  return (
    <div className="min-h-screen p-2 bg-gray-100">
      {cart.length > 0 && <CheckoutStepper />}

      <div className="grid max-w-6xl grid-cols-1 gap-6 mx-auto md:grid-cols-3 mt-4">
        {/* LEFT */}
        <div className="md:col-span-2">
          <h2 className="text-xl font-semibold p-3">Product Details</h2>

          {cart.length === 0 && (
            <p className="text-red-500">Cart is empty</p>
          )}

          {cart.map((item, index) => (
            <div key={index} className="p-4 bg-white mb-3 rounded-lg shadow">
              <div className="flex gap-4">
                <img src={item.image} alt="img" className="w-32 h-32 rounded" />

                <div className="flex-1">
                  <h3 className="font-semibold">{item.name}</h3>

                  <div className="mt-1 text-lg font-bold">
                    ₹{item.price}
                  </div>

                  <div className="text-gray-700">
                    Size: {item.size}
                  </div>

                  {/* QTY */}
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => decreaseQty(index)}
                      className="px-3 bg-gray-200 rounded"
                    >
                      -
                    </button>

                    <span>{item.qty}</span>

                    <button
                      onClick={() => increaseQty(index)}
                      className="px-3 bg-gray-200 rounded"
                    >
                      +
                    </button>
                  </div>

                  {/* REMOVE */}
                  <button
                    onClick={() => removeItem(index)}
                    className="flex items-center gap-1 mt-2 text-sm text-red-600"
                  >
                    <TrashIcon className="w-5 h-5" />
                    REMOVE
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT */}
        {cart.length > 0 && (
          <div>
            <PromoCode
              selectedPromo={selectedPromo}
              setSelectedPromo={setSelectedPromo}
            />

            <ProductBill cart={cart} selectedPromo={selectedPromo} />

            <button
              onClick={handleContinue}
              className="w-full py-3 mt-4 text-white bg-indigo-600 hover:bg-indigo-800 rounded-md"
            >
              Continue
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartPage;