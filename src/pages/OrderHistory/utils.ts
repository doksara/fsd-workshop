import type { CartItem } from "@/stores/cartStore";

export const formatDate = (dateString: string) =>
  new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

export const calculateOrderTotal = (orderItems: CartItem[]) =>
  orderItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );
