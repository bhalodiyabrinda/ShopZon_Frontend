import axiosInstance from "./axiosInstance";

// place order
export const PlaceOrder = async (orderData) => {
  const res = await axiosInstance.post("/order/place", orderData);
  return res.data;
};

// order list
export const getOrdersByUser = async (userId) => {
  const res = await axiosInstance.post("/order/user", { userId });
  return res.data;
};
