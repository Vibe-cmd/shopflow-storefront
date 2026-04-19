import axios from "axios";

import { ORDERS_SERVICE_URL } from "../utils/constants";

const ordersClient = axios.create({
  baseURL: ORDERS_SERVICE_URL,
  timeout: 8000,
});

export async function getProducts() {
  const response = await ordersClient.get("/products");
  return response.data;
}

export async function placeOrder(userId: number, token: string) {
  const response = await ordersClient.post(
    "/orders",
    null,
    {
      params: { user_id: userId },
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return response.data;
}

export async function getCart(userId: number) {
  const response = await ordersClient.get("/cart", { params: { user_id: userId } });
  return response.data;
}
