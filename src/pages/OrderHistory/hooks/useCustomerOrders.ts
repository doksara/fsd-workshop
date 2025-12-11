import useSWR from "swr";
import { getOrders } from "@/api/routes";
import { useAuth } from "@/contexts/AuthContext";

import type { OrderWithItems } from "../components/OrderList";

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
