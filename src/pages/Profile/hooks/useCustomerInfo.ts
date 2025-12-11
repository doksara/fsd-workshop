import useSWR from "swr";
import { getCustomerInformation } from "@/api/routes";
import { useAuth } from "@/contexts/AuthContext";
import type { CustomerInfo } from "@/pages/Checkout/interface";

export const useCustomerInfo = () => {
  const { user } = useAuth();
  const { data, error, isLoading } = useSWR<CustomerInfo[]>(
    user ? getCustomerInformation(user.id) : null
  );

  return {
    data: data ? data[0] : undefined,
    error,
    isLoading,
  };
};
