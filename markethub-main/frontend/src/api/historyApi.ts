import API from "./index";

// Get price history for any product
export const getPriceHistoryApi = async (productId: string) => {
  const res = await API.get(`/history/${productId}`);
  return res.data;
};
