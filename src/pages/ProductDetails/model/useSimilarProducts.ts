import useSWR from "swr";
import { getSimilarProducts } from "@/api/routes";
import type { Product } from "@/stores/cartStore";

export const useSimilarProducts = (categoryId?: number) => {
  const {
    data: products,
    error,
    isLoading,
  } = useSWR<Product[]>(categoryId ? getSimilarProducts(categoryId) : null);

  return {
    products: products ? products : [],
    error,
    isLoading,
  };
};
