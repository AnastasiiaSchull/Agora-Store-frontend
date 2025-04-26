"use client";

import React from "react";
import type { Product } from "@/types/product";

interface SearchResultsUIProps {
  resultsForText: string;
  noResultsText: string;
  categoryName: string;
  products: Product[];
}

export default function SearchResultsClient({
  resultsForText,
  noResultsText,
  categoryName,
  products,
}: SearchResultsUIProps) {
  return (
    <div style={{ padding: "20px" }}>
      <h1>{resultsForText}: "{categoryName}"</h1>
      {products.length === 0 && <p>{noResultsText}</p>}
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <strong>{product.name}</strong> — {product.price}$
          </li>
        ))}
      </ul>
    </div>
  );
}
