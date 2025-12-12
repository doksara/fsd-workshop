import { postJson } from "@/shared/api/http";
import type { Order } from "@/types";

import * as routes from "./routes";

interface CreateOrderPayload {
  userId: string;
}

interface OrderItem {
  id: number;
  orderId: number;
  productId: number;
  quantity: number;
}

type CreateOrderItemPayload = Omit<OrderItem, "id"> | Omit<OrderItem, "id">[];

export const createOrder = (payload: CreateOrderPayload) =>
  postJson<Order[]>(routes.order(), payload);

export const createOrderItem = (payload: CreateOrderItemPayload) =>
  postJson<OrderItem[]>(routes.orderItem(), payload);
