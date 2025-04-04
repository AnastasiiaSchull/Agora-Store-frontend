"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";

export default function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("query");
  const [products, setProducts] = useState([]);
  const l = useTranslations("Search");

  useEffect(() => {
    const fetchProducts = async () => {
      if (!query) return;
      try {
        const res = await fetch(`http://localhost:5193/api/products/search?name=${query}`)

        if (res.ok) {
          const data = await res.json();
          setProducts(data);
        } else {
          console.error("Ошибка запроса:", res.status);
        }
      } catch (error) {
        console.error("Ошибка поиска:", error);
      }
    };
    fetchProducts();
  }, [query]);

   return (
    <div style={{ padding: "20px" }}>
      <h1>{l("resultsFor")}: "{query}"</h1>
      {products.length === 0 && <p>{l("noResults")}</p>}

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
