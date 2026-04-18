import axios from "axios";
import toast from "react-hot-toast";

//  Create instance
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

//  REQUEST INTERCEPTOR (Attach Token)
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

//  RESPONSE INTERCEPTOR
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    //  NETWORK ERROR
    if (!error.response) {
      toast.error("Network error. Check backend/server ");
      return Promise.reject(error);
    }

    const status = error.response.status;
    const message = error.response?.data?.message || "Something went wrong ";

    //  401 → logout
    if (status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      toast.error("Session expired. Please login again");

      setTimeout(() => {
        window.location.replace("/login");
      }, 1500);
    }

    //  Other errors
    else {
      toast.error(message);
    }

    return Promise.reject(error);
  },
);

export default axiosInstance;
