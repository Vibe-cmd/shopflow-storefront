import { FormEvent } from "react";

import { placeOrder } from "../../api/ordersApi";
import useAuthStore from "../../store/authStore";
import useCartStore from "../../store/cartStore";

function CheckoutForm() {
  const { userId, token } = useAuthStore();
  const { clearCart } = useCartStore();

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!userId || !token) {
      return;
    }
    await placeOrder(userId, token);
    clearCart();
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>Checkout</h3>
      <button type="submit">Place Order</button>
    </form>
  );
}

export default CheckoutForm;
