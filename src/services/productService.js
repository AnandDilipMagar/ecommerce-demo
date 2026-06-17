import { fetchProducts } from "../api/productApi";

export const getProducts = async () => {
  const products = await fetchProducts();

  return products;
};