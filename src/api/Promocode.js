import axiosInstance from "./axiosInstance";

// promo code list 
export const getPromoCode = async () => {
  const res = await axiosInstance.get("/promo/all");
  return res.data;
};
