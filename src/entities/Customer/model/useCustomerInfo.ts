import useSWR from "swr";
import { useAuth } from "@/shared/lib/supabase";

import type { CustomerInfo } from "./types";
import { getCustomerInformation } from "../api/routes";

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
