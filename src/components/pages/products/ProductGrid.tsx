import { ProductCard } from "@/components/ui/ProductCard";
import type { Product } from "@/types/product";
import "@/styles/product-grid.css"
interface Props {
  products: Product[];
}
export default function ProductGrid({ products }: Props) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
