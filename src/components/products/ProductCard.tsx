import { formatCurrency } from "../../utils/formatCurrency";

type ProductCardProps = {
  id: number;
  name: string;
  price: number;
};

function ProductCard({ id, name, price }: ProductCardProps) {
  return (
    <article>
      <h4>{name}</h4>
      <p>ID: {id}</p>
      <p>{formatCurrency(price)}</p>
      <button>Add to cart</button>
    </article>
  );
}

export default ProductCard;
