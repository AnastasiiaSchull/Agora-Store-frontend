"use client";

import { useEffect, useState } from "react";
import { getRecommendedProducts } from "@/services/products";
import Cookies from "js-cookie";
import "@/styles/main.css";
import { RecommendationCard } from "@/components/ui/RecommendationCard";
import type { Product } from "@/types/product";
import { Recommendations } from "./Recommendations";

export default function DynamicRecommendations() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const queries = JSON.parse(localStorage.getItem("recentSearches") || "[]");
    const basket = JSON.parse(Cookies.get("basket") || "[]");

    getRecommendedProducts(queries, basket)
    .then(setProducts)
    .catch((error: any) => {
      console.error("Ошибка загрузки рекомендаций:", error);
      setProducts([]);
    });
}, []);

  return (
    <section className="recommendations">
      <h2 className="recommendations-title">Recommended for you</h2>
        {products.length === 0 ? (
        <Recommendations /> 
      ) : (
      <div className="recommendations-grid">
        {products.map((product) => (
          <RecommendationCard
            key={product.id}
            id={product.id}
            title={product.name || "Unnamed Product"}
            image={product.imagePath}
            rating={product.rating || 0}
            price={`$${product.price ?? "0.00"}`}
            />
        ))}
      </div>
      )}
    </section>
  );
}
