import useSWR from "swr";
import { getCategories } from "@/api/routes";
import type { Category } from "@/types";

export const useCategories = () => {
  const { data, error, isLoading } = useSWR<Category[]>(getCategories());

  return {
    data,
    error,
    isLoading,
  };
};
