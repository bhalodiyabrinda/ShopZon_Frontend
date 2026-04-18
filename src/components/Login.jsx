import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { assets } from "../assets/assets";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
import { register, login } from "../api/Auth";

function Login() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [err, setErr] = useState({});

  //  VALIDATION
  const validateField = (name, value) => {
    let error = "";

    if (!isLogin && name === "fullName") {
      if (!value) error = "Full Name is required";
      else if (!/^[A-Za-z\s]+$/.test(value)) error = "Only letters allowed";
    }

    if (name === "email") {
      if (!value) error = "Email is required";
      else if (!/\S+@\S+\.\S+/.test(value)) error = "Enter valid email";
    }

    if (name === "password") {
      if (!value) error = "Password is required";
      else if (value.length < 6)
        error = "Password must be at least 6 characters";
    }

    return error;
  };

  //  HANDLE CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });

    setErr({
      ...err,
      [name]: validateField(name, value),
    });
  };

  //  SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    let newErr = {};

    Object.keys(form).forEach((field) => {
      if (isLogin && field === "fullName") return;

      const error = validateField(field, form[field]);
      if (error) newErr[field] = error;
    });

    setErr(newErr);

    if (Object.keys(newErr).length !== 0) {
      toast.error("Please fix errors");
      return;
    }

    try {
      if (isLogin) {
        const res = await login({
          email: form.email,
          password: form.password,
        });

        const token = res?.token || res?.data?.token;
        const user = res?.data;

        if (token) localStorage.setItem("token", token);

        if (user?._id) {
          localStorage.setItem("user", JSON.stringify(user));
          localStorage.setItem("userId", user._id);
        }

        window.dispatchEvent(new Event("login"));

        toast.success("Login Successful");
        navigate("/");
      } else {
        // 📝 REGISTER
        console.log("Register Data:", form);

        const res = await register({
          name: form.fullName,
          email: form.email,
          password: form.password,
          role: "user",
        });

        toast.success(res?.message || "Registration Successful");

        // reset form
        setForm({
          fullName: "",
          email: "",
          password: "",
        });

        setIsLogin(true);
      }
    } catch (error) {
      console.log(error);

      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Something went wrong",
      );
    }
  };

  return (
    <div className="flex items-center justify-center bg-gray-200 p-10">
      <div className="bg-white rounded-xl shadow-lg flex max-w-5xl  w-full overflow-hidden">
        {/* LEFT IMAGE */}
        <div className="w-1/2 hidden md:flex items-center justify-center bg-gray-100 p-10">
          <img src={assets.login} className="w-96 " alt="login" />
        </div>

        {/* FORM */}
        <div className="w-full md:w-1/2 p-8">
          <div className="flex justify-center">
            <img src={assets.logo} className="w-40 mb-2" alt="logo" />
          </div>

          <h1 className="mb-6 text-3xl font-bold text-center text-gray-700">
            {isLogin ? "Login" : "Register"}
          </h1>

          <form onSubmit={handleSubmit} className="space-y-7">
            {/* FULL NAME */}
            {!isLogin && (
              <div className="relative">
                <label>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Enter Name"
                  className="w-full mt-1 bg-gray-200 text-gray-800 rounded-md px-4 py-2"
                />
                <p className="absolute left-0 top-full mt-1 text-red-500 text-sm">
                  {err.fullName}
                </p>
              </div>
            )}

            {/* EMAIL */}
            <div className="relative">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="example@gmail.com"
                className="w-full mt-1 bg-gray-200 text-gray-800 rounded-md px-4 py-2"
              />
              <p className="absolute left-0 top-full mt-1 text-red-500 text-sm">
                {err.email}
              </p>
            </div>

            {/* PASSWORD */}
            <div className="relative">
              <label>Password</label>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter Password"
                className="w-full mt-1 bg-gray-200 text-gray-800 rounded-md px-4 py-2"
              />

              <div
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[38px] cursor-pointer"
              >
                {showPassword ? (
                  <EyeSlashIcon className="w-5 h-5" />
                ) : (
                  <EyeIcon className="w-5 h-5" />
                )}
              </div>

              <p className="absolute left-0 top-full mt-1 text-red-500 text-sm">
                {err.password}
              </p>
            </div>

            {/* BUTTON */}
            <button className="w-full bg-indigo-600 hover:bg-indigo-800 text-white py-2 rounded cursor-pointer">
              {isLogin ? "LOGIN" : "REGISTER"}
            </button>

            {/* SWITCH */}
            <p className="text-center text-sm text-gray-500">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <span
                className="text-indigo-600 cursor-pointer ml-1"
                onClick={() => setIsLogin(!isLogin)}
              >
                {isLogin ? "SIGN UP" : "LOGIN"}
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
