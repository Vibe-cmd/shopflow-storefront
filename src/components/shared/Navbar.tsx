import { Link } from "react-router-dom";

import useAuthStore from "../../store/authStore";
import useCartStore from "../../store/cartStore";

function Navbar() {
  const { isAuthenticated, clearAuth } = useAuthStore();
  const { total } = useCartStore();

  return (
    <nav>
      <Link to="/">ShopFlow</Link> | <Link to="/products">Products</Link> | <Link to="/cart">Cart ({total})</Link> | <Link to="/checkout">Checkout</Link>
      {isAuthenticated ? <button onClick={clearAuth}>Logout</button> : <Link to="/profile">Login</Link>}
    </nav>
  );
}

export default Navbar;
