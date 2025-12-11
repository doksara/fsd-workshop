import { createFileRoute } from "@tanstack/react-router";
import { OrderHistory } from "@/pages/OrderHistory";

export const Route = createFileRoute("/_layout/order-history")({
  component: OrderHistory,
  head: () => ({
    meta: [
      {
        title: "Order History :: vibeshop",
      },
      {
        name: "description",
        content:
          "View and manage your past orders at vibeshop. Track your purchases and rediscover your favorite products.",
      },
    ],
  }),
});
