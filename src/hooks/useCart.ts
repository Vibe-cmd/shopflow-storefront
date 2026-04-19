import { getCart } from "../api/ordersApi";
import useAuthStore from "../store/authStore";
import useCartStore from "../store/cartStore";

export function useCart() {
  const { userId } = useAuthStore();
  const { items, total, setCart, clearCart } = useCartStore();

  async function refreshCart() {
    if (!userId) {
      return;
    }
    const data = await getCart(userId);
    setCart(Array.isArray(data) ? data : data.items ?? []);
  }

  return {
    items,
    total,
    refreshCart,
    clearCart,
  };
}
