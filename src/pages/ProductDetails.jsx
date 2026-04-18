/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProductById, getRelatedProducts } from "../api/Product";
import {
  getWishList,
  addToWishList,
  removeFromWishList,
} from "../api/wishlist";
import Spinner from "../components/Spinner";
import toast from "react-hot-toast";
import { HeartIcon } from "@heroicons/react/24/solid";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [selectedSize, setSelectedSize] = useState("M");
  const [loading, setLoading] = useState(true);
  const [wishlistIds, setWishlistIds] = useState([]);
  const userId = JSON.parse(localStorage.getItem("user"))?._id;
  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

  //  FETCH PRODUCT + RELATED
  useEffect(() => {
    const fetchProductAndRelated = async () => {
      try {
        setLoading(true);

        const res = await getProductById(id);

        if (res.success && res.data.length > 0) {
          const prod = res.data[0];
          setProduct(prod);

          //  FETCH RELATED USING CATEGORY
          const relatedRes = await getRelatedProducts(prod._id, prod.category);

          if (relatedRes?.success) {
            setRelated(relatedRes.data || []);
          }
        } else {
          setProduct(null);
        }
      } catch (err) {
        setProduct(null, err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProductAndRelated();
  }, [id]);

  //  FETCH WISHLIST
  const fetchWishlist = async () => {
    try {
      const res = await getWishList(userId);
      const ids = (res?.data || []).map((item) => item._id);
      setWishlistIds(ids);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (userId) fetchWishlist();

    const handleWishlistUpdate = () => {
      fetchWishlist();
    };

    window.addEventListener("wishlistUpdated", handleWishlistUpdate);

    return () => {
      window.removeEventListener("wishlistUpdated", handleWishlistUpdate);
    };
  }, [userId]);

  //  ADD TO CART
  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const item = {
      _id: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedSize,
      qty: 1,
    };

    cart.push(item);
    localStorage.setItem("cart", JSON.stringify(cart));

    window.dispatchEvent(new Event("cartUpdated"));

    toast.success("Added to cart");
  };

  //  BUY NOW
  const handleBuyNow = () => {
    if (!userId) {
      toast.error("Please login first");
      return;
    }

    const key = `cart_${userId}`;

    const item = {
      _id: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedSize,
      qty: 1,
    };

    localStorage.setItem(key, JSON.stringify([item]));

    window.dispatchEvent(new Event("cartUpdated"));

    toast.success("Select address");
    navigate("/address");
  };

  //  WISHLIST
  const handleWishlist = async () => {
    try {
      const exists = wishlistIds.includes(product._id);

      if (exists) {
        await removeFromWishList(userId, product._id);
        setWishlistIds((prev) => prev.filter((id) => id !== product._id));
        window.dispatchEvent(new Event("wishlistUpdated"));
        toast.success("Removed from wishlist");
      } else {
        await addToWishList(userId, product._id);
        setWishlistIds((prev) => [...prev, product._id]);
        window.dispatchEvent(new Event("wishlistUpdated"));
        toast.success("Added to wishlist");
      }
    } catch (error) {
      toast.error("Wishlist action failed", error);
    }
  };

  const isWishlisted = (id) => wishlistIds.includes(id);

  //  LOADING
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Spinner />
      </div>
    );
  }

  //  NOT FOUND
  if (!product) {
    return (
      <h2 className="mt-10 text-center text-xl font-semibold">
        Product not found
      </h2>
    );
  }

  return (
    <div className="p-6 bg-gray-100">
      <div className="grid max-w-6xl grid-cols-1 gap-6 mx-auto md:grid-cols-2">
        {/* LEFT */}
        <div className="relative p-4 flex items-center justify-center bg-white rounded-lg shadow">
          <button
            onClick={handleWishlist}
            className="absolute top-3 right-3 z-10 p-2 bg-white rounded-full shadow"
          >
            <HeartIcon
              className={`w-6 h-6 ${
                isWishlisted(product._id)
                  ? "text-red-500 scale-110"
                  : "text-gray-400"
              }`}
            />
          </button>

          <img
            src={product?.image}
            alt={product?.name}
            className="w-full max-h-100 object-contain rounded-lg"
          />
        </div>

        {/* RIGHT */}
        <div className="space-y-5">
          <div className="p-5 bg-white rounded-lg shadow">
            <h1 className="text-2xl font-semibold">{product?.name}</h1>
            <p className="mt-2 text-gray-600">{product?.description}</p>
            <p className="mt-2 font-semibold text-xl text-gray-800">
              ₹{product?.price}
            </p>
          </div>

          {/* SIZE */}
          <div className="p-5 bg-white rounded-lg shadow">
            <h2 className="mb-3 font-semibold">Select Size</h2>

            <div className="flex gap-3">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 border rounded-full ${
                    selectedSize === size
                      ? "bg-indigo-600 text-white"
                      : "border-gray-400"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* BUTTONS */}
          <div className="p-5 bg-white rounded-lg shadow">
            <div className="flex gap-4 mt-4">
              <button
                onClick={handleAddToCart}
                className="w-1/2 py-3 text-indigo-600 border border-indigo-600 rounded-lg"
              >
                Add to Cart
              </button>

              <button
                onClick={handleBuyNow}
                className="w-1/2 py-3 text-white bg-indigo-600 rounded-lg"
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      </div>

      {/*  RELATED PRODUCTS SECTION */}
      <div className="max-w-6xl mx-auto mt-10">
        <h2 className="mb-4 text-xl font-bold">Related Products</h2>

        {related.length === 0 ? (
          <p>No related products</p>
        ) : (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4">
            {related.map((item) => (
              <div
                key={item._id}
                onClick={() => navigate(`/product/${item._id}`)}
                className="cursor-pointer flex flex-col bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl"
              >
                <div className="flex items-center justify-center p-3 h-60 bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-52 object-cover"
                  />
                </div>

                <div className="p-3">
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <p className="text-sm text-gray-500 truncate">
                    {item.description}
                  </p>
                  <p className="font-bold mt-2">₹{item.price}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductDetails;
