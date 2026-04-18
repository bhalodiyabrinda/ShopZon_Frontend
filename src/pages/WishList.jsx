/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { getWishList, removeFromWishList } from "../api/wishlist";
import toast from "react-hot-toast";
import Spinner from "../components/Spinner";
import { useNavigate } from "react-router-dom";
import { HeartIcon } from "@heroicons/react/24/solid";

function WishList() {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const userId = JSON.parse(localStorage.getItem("user"))?._id;

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      const res = await getWishList(userId);

      setWishlist(res?.data || []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load wishlist");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) fetchWishlist();
  }, [userId]);

  const handleProductClick = (id) => {
    navigate(`/product/${id}`);
  };

  const handleRemove = async (id) => {
    try {
      await removeFromWishList(userId, id);

      const updated = wishlist.filter((item) => item._id !== id);
      setWishlist(updated);

      window.dispatchEvent(new Event("wishlistUpdated"));

      toast.success("Removed from wishlist");
    } catch (error) {
      toast.error("Failed to remove", error);
    }
  };
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen px-3 py-5 bg-gray-200 sm:px-6 md:px-10 lg:px-16">
      <h1 className="mb-5 text-lg font-bold text-center text-gray-800 sm:text-2xl md:text-3xl md:mb-6">
        My Wishlist
      </h1>

      {wishlist.length === 0 ? (
        <p className="text-center text-red-500">No Items in Wishlist</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {wishlist.map((item) => (
            <div
              key={item._id}
              onClick={() => handleProductClick(item._id)}
              className="flex flex-col h-full overflow-hidden bg-white shadow-md rounded-xl hover:shadow-xl cursor-pointer relative"
            >
              {/*  Heart Icon */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemove(item._id);
                }}
                className="absolute top-2 right-2 z-10 p-1 bg-white rounded-full shadow"
              >
                <HeartIcon className="w-6 h-6 text-red-500" />
              </button>

              {/* IMAGE */}
              <div className="flex items-center justify-center p-3 h-65 bg-gray-100 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-60 object-cover"
                />
              </div>

              {/* CONTENT */}
              <div className="flex flex-col flex-1 p-3">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-sm font-semibold text-gray-600 truncate">
                    {item.description}
                  </p>

                  <p className="mt-2 mb-2 font-bold text-gray-800">
                    ₹{item.price}
                  </p>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const cart = JSON.parse(localStorage.getItem("cart")) || [];

                    cart.push({
                      _id: item._id,
                      name: item.name,
                      price: item.price,
                      image: item.image,
                      qty: 1,
                      size: "M",
                    });

                    localStorage.setItem("cart", JSON.stringify(cart));
                    window.dispatchEvent(new Event("cartUpdated"));

                    toast.success("Added to cart");
                  }}
                  className="w-full py-2 mt-auto text-white bg-indigo-600 hover:bg-indigo-800 rounded-md"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default WishList;
