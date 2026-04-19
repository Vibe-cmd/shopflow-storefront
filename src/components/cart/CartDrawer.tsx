import useCartStore from "../../store/cartStore";
import CartItem from "./CartItem";

function CartDrawer() {
  const { items, total } = useCartStore();

  return (
    <aside>
      <h3>Cart</h3>
      <ul>
        {items.map((item) => (
          <CartItem key={item.product_id} productId={item.product_id} quantity={item.quantity} />
        ))}
      </ul>
      <p>Total items: {total}</p>
    </aside>
  );
}

export default CartDrawer;
