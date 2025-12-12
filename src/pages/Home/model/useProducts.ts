import useSWR from "swr";
import { getProducts } from "@/api/routes";
import type { Product } from "@/stores/cartStore";

export const useProducts = () => {
  const { data, error, isLoading } = useSWR<Product[]>(getProducts());

  return {
    data,
    error,
    isLoading,
  };
};
