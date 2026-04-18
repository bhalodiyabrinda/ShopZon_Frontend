import axiosInstance from "./axiosInstance";

//  wishlist
export const getWishList = async (userId) => {
  const res = await axiosInstance.get(`/wish-list/${userId}`);
  return res.data;
};

// add wishlist
export const addToWishList = async (userId, productId) => {
  const res = await axiosInstance.post(`/wish-list/add`, {
    userId,
    productId: [productId],
  });
  return res.data;
};

// remove wishlist
export const removeFromWishList = async (userId, productId) => {
  const res = await axiosInstance.delete(`/wish-list/${userId}/${productId}`);
  return res.data;
};
