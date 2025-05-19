"use client";

import React from "react";
import { useEffect } from "react";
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

  useEffect(() => {
  if (typeof window !== "undefined" && categoryName) {
    localStorage.setItem("lastSearchQuery", categoryName);
  }
}, [categoryName]);

  return (
  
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
