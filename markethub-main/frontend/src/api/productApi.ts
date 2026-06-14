import API from "./index";

export const scrapeProduct = async (url: string, productId: string) => {
  const response = await API.post("/scrape/amazon", { url, productId });
  return response.data;
};

export const getProductDetailsApi = async (productId: string) => {
  const res = await API.get(`/products/${productId}`);
  return res.data;
};
