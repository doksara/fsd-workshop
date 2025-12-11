import { Package } from "lucide-react";
import { Card } from "@/components/ui/card";

export const EmptyState = () => (
  <Card className="p-8 text-center">
    <Package className="mx-auto h-12 w-12 text-gray-400" />
    <h3 className="mt-4 font-medium text-gray-900 text-lg">No orders found</h3>
    <p className="mt-2 text-gray-600">You haven't placed any orders yet.</p>
  </Card>
);
