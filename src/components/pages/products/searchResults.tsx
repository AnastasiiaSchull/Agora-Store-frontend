"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { categoryMap } from "@/utils/category-map"; 
import { searchProductsByName } from "@/services/products";

export default function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("query");
  const [products, setProducts] = useState([]);
  const translate = useTranslations("Search");
  const tCategories= useTranslations("Categories");
  const mappedQuery = categoryMap[query ?? ""] ?? query;
  
  useEffect(() => {
    const loadProducts = async () => {
      if (!query) return;
      try {
        const data = await searchProductsByName(mappedQuery);
        setProducts(data);
      } catch (error) {
        console.error("ошибка при поиске:", error);
      }
    };

    loadProducts();
  }, [query]);

   return (
    <div style={{ padding: "20px" }}>
      <h1>{translate("resultsFor")}: "{tCategories(query ?? "", { fallback: query })}"</h1>
      {products.length === 0 && <p>{translate("noResults")}</p>}

      <ul>
        {products.map((product: any) => (
          <li key={product.id}>
            <strong>{product.name}</strong> — {product.price}$
          </li>
        ))}
      </ul>
    </div>
  );
}
