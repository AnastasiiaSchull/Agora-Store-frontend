"use client";

import { ProductCard } from "@/components/ui/ProductCard";
import type { Product } from "@/types/product";
import { useTranslations } from "next-intl";
import "@/styles/product-grid.css";
export default function SimilarProductsGrid({ products }: { products: Product[] }) {
  const t = useTranslations("ProductDetails");

  return (
    <div className="similar-products">
      <h2>{t("similarProducts")}</h2>
      <div className="product-grid-similar">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
