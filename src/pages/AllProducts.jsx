/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProducts } from "../api/Product";
import {
  getWishList,
  addToWishList,
  removeFromWishList,
} from "../api/wishlist";
import toast from "react-hot-toast";
import Spinner from "../components/Spinner";
import { HeartIcon } from "@heroicons/react/24/solid";
import Search from "../components/Search";
import { useLocation } from "react-router-dom";
function AllProducts() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchResults, setSearchResults] = useState([]); // ✅ NEW
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [wishlistIds, setWishlistIds] = useState([]);

  const userId = JSON.parse(localStorage.getItem("user"))?._id;

  const location = useLocation();
  const searchQuery = location.state?.search || "";
  // FETCH PRODUCTS
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await getProducts();

      if (res?.success) {
        const data = res.data || [];

        setProducts(data);
        setFilteredProducts(data);

        const uniqueCategories = [
          "All",
          ...new Set(data.map((item) => item.category)),
        ];
        setCategories(uniqueCategories);
      } else {
        toast.error(res?.message);
      }
    } catch (error) {
      toast.error("Failed to load products", error);
    } finally {
      setLoading(false);
    }
  };

  // FETCH WISHLIST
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
    fetchProducts();
    if (userId) fetchWishlist();

    const handleWishlistUpdate = () => {
      fetchWishlist();
    };

    window.addEventListener("wishlistUpdated", handleWishlistUpdate);

    return () => {
      window.removeEventListener("wishlistUpdated", handleWishlistUpdate);
    };
  }, []);

  // CATEGORY FILTER
  useEffect(() => {
    if (selectedCategory === "All") {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(
        (item) => item.category === selectedCategory,
      );
      setFilteredProducts(filtered);
    }
  }, [selectedCategory, products]);

  const handleProductClick = (id) => {
    navigate(`/product/${id}`);
  };
  useEffect(() => {
    let filtered = products;

    // category filter
    if (selectedCategory !== "All") {
      filtered = filtered.filter((item) => item.category === selectedCategory);
    }

    // search filter
    if (searchQuery) {
      filtered = filtered.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    setFilteredProducts(filtered);
  }, [selectedCategory, products, searchQuery]);

  useEffect(() => {
    if (!searchQuery) {
      setFilteredProducts(products);
      return;
    }

    const filtered = products.filter((item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()),
    );

    setFilteredProducts(filtered);
  }, [searchQuery, products]);
  // ADD TO CART
  const handleAddToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const item = {
      _id: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: 1,
      size: "M",
    };

    cart.push(item);
    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));

    toast.success("Added to cart");
  };

  const handleWishlist = async (product) => {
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

  const displayProducts =
    searchResults.length > 0 ? searchResults : filteredProducts;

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
        {selectedCategory === "All"
          ? "All Products"
          : `${selectedCategory} Wear`}
      </h1>

      {/* PRODUCTS */}
      {displayProducts.length === 0 ? (
        <p className="text-center text-red-500">No Products Found</p>
      ) : (
        <div>
          {/* CATEGORY FILTER */}
          <div className="flex mb-6">
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setSearchResults([]); // ✅ reset search
              }}
              className="px-4 py-2 border rounded-md shadow-sm bg-gray-300 outline-none"
            >
              {categories.map((cat, index) => (
                <option key={index} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {displayProducts.map((item) => (
              <div
                key={item._id}
                onClick={() => handleProductClick(item._id)}
                className="relative flex flex-col h-full overflow-hidden bg-white shadow-md rounded-xl hover:shadow-xl cursor-pointer"
              >
                {/* HEART */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleWishlist(item);
                  }}
                  className="absolute top-2 right-2 z-10 p-1 bg-white rounded-full shadow"
                >
                  <HeartIcon
                    className={`w-6 h-6 transition ${
                      isWishlisted(item._id)
                        ? "text-red-500 scale-110"
                        : "text-gray-400"
                    }`}
                  />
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
                      handleAddToCart(item);
                    }}
                    className="w-full py-2 mt-auto text-white bg-indigo-600 hover:bg-indigo-800 rounded-md"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default AllProducts;
