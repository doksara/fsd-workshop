import { Package } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { useAuth } from "@/contexts/AuthContext";

import { EmptyState } from "./components/EmptyState";
import { OrderList } from "./components/OrderList";
import { useCustomerOrders } from "./hooks/useCustomerOrders";

export function OrderHistory() {
  const { user } = useAuth();
  const { data, isLoading } = useCustomerOrders();

  if (!user) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8">
        <div className="text-center">
          <Package className="mx-auto h-12 w-12 text-gray-400" />
          <h1 className="mt-4 font-bold text-2xl text-gray-900">
            Please sign in to view your order history
          </h1>
          <p className="mt-2 text-gray-600">
            You need to be logged in to access your order history.
          </p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return <Spinner />;
  }

  return (
    <div className="mx-auto w-full max-w-4xl grow-1 px-4 py-8">
      <div className="mb-8">
        <h1 className="font-bold text-3xl text-gray-900">Order History</h1>
        <p className="mt-2 text-gray-600">View and manage your past orders</p>
      </div>

      {data?.length === 0 ? <EmptyState /> : <OrderList orders={data ?? []} />}
    </div>
  );
}
