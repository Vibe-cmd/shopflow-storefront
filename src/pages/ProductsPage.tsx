import { useEffect, useState } from "react";

import { getProducts } from "../api/ordersApi";
import ProductGrid from "../components/products/ProductGrid";

type Product = { id: number; name: string; price: number };

function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    getProducts().then((data) => {
      const list = Array.isArray(data?.items) ? data.items : [];
      setProducts(list);
    });
  }, []);

  return (
    <div>
      <h2>Products</h2>
      <ProductGrid products={products} />
    </div>
  );
}

export default ProductsPage;
