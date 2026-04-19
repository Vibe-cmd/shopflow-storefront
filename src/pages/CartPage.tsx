import { useEffect } from "react";

import CartDrawer from "../components/cart/CartDrawer";
import { useCart } from "../hooks/useCart";

function CartPage() {
  const { refreshCart } = useCart();

  useEffect(() => {
    refreshCart();
  }, []);

  return (
    <div>
      <h2>Your Cart</h2>
      <CartDrawer />
    </div>
  );
}

export default CartPage;
