import axiosInstance from "./axiosInstance";

// product list
export const getProducts = async () => {
  const res = await axiosInstance.get("/food/list");
  return res.data;
};

// product details
export const getProductById = async (id) => {
  const res = await axiosInstance.get(`/food/${id}`);
  return res.data;
};

// product search
export const getSearch = async (searchText) => {
  const res = await axiosInstance.get(`/food/list?search=${searchText}`);
  return res.data;
};

// pproduct suggestions
export const getRelatedProducts = async (productId, category) => {
  const res = await axiosInstance.get(
    `/food/related?productId=${productId}&category=${category}`,
  );
  return res.data;
};
