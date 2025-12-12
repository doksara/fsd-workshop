import { createFileRoute } from "@tanstack/react-router";
import { Checkout } from "@/pages/Checkout";

export const Route = createFileRoute("/_layout/checkout")({
  component: Checkout,
  head: () => ({
    meta: [
      {
        title: "Checkout :: vibeshop",
      },
      {
        name: "description",
        content:
          "Complete your purchase and get your products delivered to your doorstep. Easy, fast, and secure checkout process.",
      },
    ],
  }),
});
