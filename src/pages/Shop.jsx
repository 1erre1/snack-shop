import { products } from "../products";
import ProductCard from "../components/ProductCard";

export default function Shop({ addToCart }) {
  return (
    <section className="grid gap-4 sm:grid-cols-3 p-5">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
          image={product.image}
          onAdd={() => addToCart(product)}
        />
      ))}
    </section>
  );
}
