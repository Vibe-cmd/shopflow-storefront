import ProductCard from "./ProductCard";

type Product = {
  id: number;
  name: string;
  price: number;
};

type ProductGridProps = {
  products: Product[];
};

function ProductGrid({ products }: ProductGridProps) {
  return (
    <section>
      {products.map((product) => (
        <ProductCard key={product.id} id={product.id} name={product.name} price={product.price} />
      ))}
    </section>
  );
}

export default ProductGrid;
