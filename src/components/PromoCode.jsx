/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/set-state-in-effect */
import React, { useEffect, useState } from "react";
import { getPromoCode } from "../api/Promocode";

function PromoCode({ selectedPromo, setSelectedPromo }) {
  const [promoCodes, setPromoCodes] = useState([]);

  //  FETCH PROMOS
  const fetchPromoCodes = async () => {
    try {
      const data = await getPromoCode();

      if (data.success) {
        const validPromos = data.data.filter(
          (p) => p.isActive && new Date(p.expiryDate) > new Date(),
        );

        setPromoCodes(validPromos);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const savedPromo = localStorage.getItem("promo");

    if (savedPromo) {
      setSelectedPromo(JSON.parse(savedPromo));
    }

    fetchPromoCodes();
  }, []);

  //  HANDLE CHANGE
  const handlePromoChange = (value) => {
    if (!value) {
      setSelectedPromo(null);
      localStorage.removeItem("promo");
      return;
    }

    const selected = promoCodes.find((p) => p._id === value);

    setSelectedPromo(selected);

    localStorage.setItem("promo", JSON.stringify(selected));
  };

  return (
    <div className="p-5 mt-13 bg-white rounded-lg shadow h-fit">
      <h2 className="mb-4 font-semibold">Promo Code</h2>

      <select
        value={selectedPromo?._id || ""}
        className="w-full h-10 px-2 bg-gray-100 rounded-sm"
        onChange={(e) => handlePromoChange(e.target.value)}
      >
        <option value="">Select Promo Code</option>

        {promoCodes.map((promo) => (
          <option key={promo._id} value={promo._id}>
            {promo.promoCode} - ₹{promo.discount} OFF
          </option>
        ))}
      </select>

      {selectedPromo && (
        <div className="mt-3 p-2 bg-green-100 text-green-700 rounded text-sm flex justify-between items-center">
          <span>Applied: {selectedPromo.promoCode}</span>

          <button
            onClick={() => handlePromoChange("")}
            className="text-red-500 text-xs cursor-pointer"
          >
            Remove
          </button>
        </div>
      )}
    </div>
  );
}

export default PromoCode;
