"use client";

import React from "react";
import type { Product } from "@/types/product";
import ProductFiltersSidebar from "@/components/pages/products/ProductFiltersSidebar";
import Navbar from "@/components/ui/Navbar";
import {Footer} from "@/components/ui/Footer";
import ProductGrid from "@/components/pages/products/ProductGrid";
import "@/styles/product-grid.css";
import "@/styles/product-filters-sidebar.css";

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
    // <div style={{ padding: "20px" }}>
    //   <h1>{resultsForText}: "{categoryName}"</h1>
    //   {products.length === 0 && <p>{noResultsText}</p>}
    //   <ul>
    //     {products.map((product) => (
    //       <li key={product.id}>
    //         <strong>{product.name}</strong> — {product.price}$
    //       </li>
    //     ))}
    //   </ul>
    // </div>
     <div>     
          <Navbar />
            <div className="catalog-layout">
              <ProductFiltersSidebar />
                <div className="catalog-content">
                <ProductGrid products={products} />
                </div>
            </div>
          <Footer />
    </div>
  );
}
