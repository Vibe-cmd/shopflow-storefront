type CartItemProps = {
  productId: number;
  quantity: number;
};

function CartItem({ productId, quantity }: CartItemProps) {
  return (
    <li>
      Product {productId} x {quantity}
    </li>
  );
}

export default CartItem;
