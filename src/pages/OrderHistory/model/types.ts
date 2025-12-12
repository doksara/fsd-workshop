import type { Product } from "@/stores/cartStore";
import type { Order } from "@/types";

export type OrderWithItems = Order & {
  order_item: {
    product: Product;
    quantity: number;
  }[];
};
