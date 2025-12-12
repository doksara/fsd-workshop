import useSWR from "swr";
import { getOrders } from "@/api/routes";
import { useAuth } from "@/shared/lib/supabase";

import type { OrderWithItems } from "./types";

export const useCustomerOrders = () => {
  const { user } = useAuth();
  const { data, error, isLoading } = useSWR<OrderWithItems[]>(
    user ? getOrders(user.id) : null
  );

  return {
    data,
    error,
    isLoading,
  };
};
