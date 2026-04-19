type ProductDetailProps = {
  id: number;
  name: string;
  description?: string;
};

function ProductDetail({ id, name, description }: ProductDetailProps) {
  return (
    <section>
      <h3>{name}</h3>
      <p>Product #{id}</p>
      <p>{description ?? "No description available."}</p>
    </section>
  );
}

export default ProductDetail;
