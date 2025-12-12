import useSWR from "swr";
import { getProduct } from "@/api/routes";
import type { Product } from "@/stores/cartStore";

export const useProductDetails = (productId: number) => {
  const {
    data: productDetails,
    error,
    isLoading,
  } = useSWR<Product[]>(getProduct(productId));

  return {
    product: productDetails ? productDetails[0] : undefined,
    error,
    isLoading,
  };
};
