/* eslint-disable react-hooks/set-state-in-effect */
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  MagnifyingGlassIcon,
  HeartIcon,
  ShoppingCartIcon,
  XMarkIcon,
  Bars3Icon,
  CubeIcon,
  UserIcon,
  ArrowRightOnRectangleIcon,
} from "@heroicons/react/24/outline";
import { assets } from "../assets/assets";
import toast from "react-hot-toast";
import Search from "./Search";

function UserNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [user, setUser] = useState(null);

  const [openProfile, setOpenProfile] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const navigate = useNavigate();

  //  AUTH
  const checkLogin = () => {
    const token = localStorage.getItem("token");
    const userData = JSON.parse(localStorage.getItem("user"));

    setIsLoggedIn(!!token);
    setUser(userData);
  };

  //  CART
  const updateCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartCount(cart.length);
  };

  useEffect(() => {
    checkLogin();
    updateCart();

    const handleAuth = () => {
      checkLogin();
      updateCart();
    };

    //  FIXED EVENTS
    window.addEventListener("login", checkLogin);
    window.addEventListener("login", updateCart);
    window.addEventListener("login", handleAuth);
    window.addEventListener("cartUpdated", updateCart);

    return () => {
      window.removeEventListener("login", handleAuth);
      window.removeEventListener("login", checkLogin);
      window.removeEventListener("login", updateCart);
      window.removeEventListener("cartUpdated", updateCart);
    };
  }, []);

  //  LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("userId");

    setIsLoggedIn(false);
    setCartCount(0);

    //  IMPORTANT
    window.dispatchEvent(new Event("login"));

    toast.success("Logged out successfully");
    navigate("/login");
  };

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white shadow-md">
        <div className="px-4 mx-auto max-w-7xl">
          <div className="flex items-center justify-between h-20">
            {/* LOGO */}
            <div className="flex items-center space-x-8">
              <img src={assets.logo} alt="Logo" className="h-15" />

              {isLoggedIn && (
                <div className="text-xl hidden md:flex items-center space-x-6">
                  <Link to="/" className="font-semibold hover:text-gray-500">
                    Home
                  </Link>

                  <Link
                    to="/all-product"
                    className="font-semibold hover:text-gray-500"
                  >
                    Products
                  </Link>

                  <a
                    href="#footer"
                    className="font-semibold hover:text-gray-500"
                  >
                    Contact
                  </a>
                </div>
              )}
            </div>

            {/* SEARCH */}
            {isLoggedIn && (
            <Search/>
              
            )}

            {/* RIGHT */}
            <div className="hidden md:flex items-center space-x-6 ">
              {isLoggedIn && (
                <>
                  {/* CART */}
                  <Link
                    to="/cart"
                    className="relative flex flex-col items-center"
                  >
                    <ShoppingCartIcon className="w-7 h-7 hover:text-gray-500" />

                    {cartCount > 0 && (
                      <span className="absolute -top-1 -right-2 flex items-center justify-center w-4 h-4 text-xs text-white bg-red-500 rounded-full">
                        {cartCount}
                      </span>
                    )}

                    <span className="text-sm hover:text-gray-500">Cart</span>
                  </Link>

                  {/* PROFILE */}
                  <div className="relative">
                    <div
                      className="flex flex-col items-center cursor-pointer"
                      onClick={() => setOpenProfile(!openProfile)}
                    >
                      <UserIcon className="w-7 h-7 hover:text-gray-500" />
                      <span className="text-sm hover:text-gray-500">
                        Profile
                      </span>
                    </div>

                    {openProfile && (
                      <div className="absolute right-0 w-56 mt-3">
                        <div className="bg-white rounded-xl shadow-xl overflow-hidden">
                          <div className="px-4 py-3 bg-gray-50">
                            <p className="text-sm font-semibold">
                              Hello {user?.name || "User"}
                            </p>
                            <p className="text-xs">{user?.email}</p>
                            <p className="text-xs font-semibold text-gray-500 ">
                              welcome back
                            </p>
                          </div>

                          <div className="py-2">
                            <Link
                              to="/wish-list"
                              onClick={() => setOpenProfile(false)}
                              className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50"
                            >
                              <HeartIcon className="w-5 h-5" />
                              Wishlist
                            </Link>

                            <Link
                              to="/order-list"
                              onClick={() => setOpenProfile(false)}
                              className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50"
                            >
                              <CubeIcon className="w-5 h-5" />
                              My Orders
                            </Link>

                            <button
                              onClick={() => {
                                setOpenProfile(false);
                                setShowLogoutModal(true);
                              }}
                              className="flex items-center w-full gap-3 px-4 py-2 text-red-500 hover:bg-red-50"
                            >
                              <ArrowRightOnRectangleIcon className="w-5 h-5" />
                              Logout
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}

              {!isLoggedIn && (
                <Link
                  to="/login"
                  className="px-5 py-2 text-white bg-indigo-600 rounded-lg"
                >
                  Login
                </Link>
              )}
            </div>

            {/* MOBILE */}
            <div className="md:hidden">
              <button onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? (
                  <XMarkIcon className="w-8 h-8" />
                ) : (
                  <Bars3Icon className="w-8 h-8" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE MENU */}
        {isOpen && (
          <div className="px-4 pb-4 space-x-4 bg-white md:hidden">
            {isLoggedIn && (
              <>
                <Link to="/">Home</Link>
                <Link to="/all-product">Products</Link>
                <Link to="/cart">Cart ({cartCount})</Link>
              </>
            )}

            {isLoggedIn ? (
              <button
                onClick={() => setShowLogoutModal(true)}
                className="w-24 py-2 text-white bg-indigo-600 rounded"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="w-24 py-2 text-white bg-indigo-600 rounded flex justify-center"
              >
                Login
              </Link>
            )}
          </div>
        )}
      </nav>

      {/* LOGOUT MODAL */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl shadow-xl w-80 p-6 text-center">
            <h2 className="text-lg font-semibold text-center">
              Are you sure you want to logout?
            </h2>

            <div className="flex justify-center mt-6 gap-35">
              <button
                onClick={() => {
                  setShowLogoutModal(false);
                  handleLogout();
                }}
                className="px-5 py-2 text-white bg-red-500 rounded-lg hover:bg-red-600 cursor-pointer"
              >
                Yes
              </button>
              <button
                onClick={() => setShowLogoutModal(false)}
                className="px-5 py-2 text-white bg-blue-500 rounded-lg hover:bg-blue-600 cursor-pointer"
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default UserNavbar;
