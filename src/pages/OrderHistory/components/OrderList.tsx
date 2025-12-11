import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import { CartListItem } from "@/pages/Checkout/components/CartListItem";
import type { Product } from "@/stores/cartStore";
import type { Order } from "@/types";

import { calculateOrderTotal, formatDate } from "../utils";

export type OrderWithItems = Order & {
  order_item: {
    product: Product;
    quantity: number;
  }[];
};

interface OrderListProps {
  orders: OrderWithItems[];
}

export const OrderList = ({ orders }: OrderListProps) => (
  <Accordion className="space-y-4" collapsible type="single">
    {orders.map((order) => (
      <AccordionItem key={order.id} value={`order-${order.id}`}>
        <Card className="overflow-hidden">
          <AccordionTrigger className="p-6 text-left hover:bg-gray-50">
            <div className="flex w-full items-center justify-between">
              <div className="flex items-center space-x-4">
                <div>
                  <h3 className="font-medium text-gray-900 text-lg">
                    Order #{order.id}
                  </h3>
                  <p className="text-gray-500 text-sm">
                    {formatDate(order.createdAt)}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="font-semibold text-gray-900 text-lg">
                    ${calculateOrderTotal(order.order_item).toFixed(2)}
                  </p>
                  <p className="text-gray-500 text-sm">
                    {order.order_item.length} item
                    {order.order_item.length !== 1 ? "s" : ""}
                  </p>
                </div>
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <div className="border-t bg-gray-50 px-6 py-4">
              <h4 className="mb-4 font-medium text-gray-700 text-sm">
                Order Items
              </h4>
              <div className="space-y-3">
                {order.order_item.map((item) => (
                  <CartListItem item={item} key={item.product.id} />
                ))}
              </div>
              <div className="mt-4 border-t pt-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900 text-lg">
                    Total:
                  </span>
                  <span className="font-semibold text-gray-900 text-xl">
                    ${calculateOrderTotal(order.order_item).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </AccordionContent>
        </Card>
      </AccordionItem>
    ))}
  </Accordion>
);
