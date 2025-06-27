"use client";

import React, { useState } from "react";
import { useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import type { Product } from "@/types/product";
import ProductFiltersSidebar from "@/components/pages/products/ProductFiltersSidebar";
import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import ProductGrid from "@/components/pages/products/ProductGrid";
import { PaginationWithLinks } from "@/components/ui/pagination";
import "@/styles/product-grid.css";
import "@/styles/product-filters-sidebar.css";
import NavbarMobile from "@/components/ui/NavbarMobile";
import { useIsMobile } from "@/hooks/useIsMobile";
import { useTranslations } from "next-intl";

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
  const [productsState, setProductsState] = useState<Product[]>(products);
  const searchParams = useSearchParams();
  const router = useRouter();
  const page = parseInt(searchParams.get("page") || "1");
  const pageSize = 8;
  const isImageSearchActive = searchParams.get("imageSearch") === "true";
  const paginatedProducts = productsState.slice(
    (page - 1) * pageSize,
    page * pageSize
  );
  const totalCount = productsState.length;
  const t = useTranslations("Search");

  useEffect(() => {
    if (isImageSearchActive) {
      const storedProducts = sessionStorage.getItem("imageSearchResults");
      if (storedProducts) {
        setProductsState(JSON.parse(storedProducts));
      } else {
        setProductsState([]);
        console.warn(
          "Image search results not found in sessionStorage, defaulting to empty."
        );
      }
    } else {
      setProductsState(products);
      sessionStorage.removeItem("imageSearchResults");
    }
  }, [searchParams, products, isImageSearchActive]);

  useEffect(() => {
    if (typeof window !== "undefined" && categoryName) {
      saveSearchQuery(categoryName); //  список Query
    }
  }, [categoryName]);

  function saveSearchQuery(newQuery: string) {
    const key = "recentSearches";
    const existing: string[] = JSON.parse(localStorage.getItem(key) || "[]");
    const updated = [newQuery, ...existing.filter((q) => q !== newQuery)];
    const limited = updated.slice(0, 3);
    localStorage.setItem(key, JSON.stringify(limited));
  }

  const isMobile = useIsMobile(); // по умолчанию 768

  if (isMobile === null) return null;

  return (
    <div>
      {isMobile ? <NavbarMobile /> : <Navbar />}
      <div className="catalog-layout">
        <ProductFiltersSidebar />
        <div className="catalog-content">
          {paginatedProducts.length > 0 ? (
            <>
              <div className="results-header">
                <h3 className="results-title">{t("results")}</h3>
                <img
                  src="/icons/menu.svg"
                  alt="Menu"
                  className="mobile-menu-icon"
                  onClick={() => console.log("toggle filter menu")}
                />
              </div>
              <ProductGrid products={paginatedProducts} />
              <div
                style={{
                  width: "100%",
                  textAlign: "center",
                  marginTop: "20px",
                }}
              >
                <div style={{ display: "inline-block" }}>
                  <PaginationWithLinks
                    page={page}
                    pageSize={pageSize}
                    totalCount={totalCount}
                    pageSearchParam="page"
                    pageSizeSelectOptions={undefined}
                  />
                </div>
              </div>
            </>
          ) : (
            <p>{noResultsText}</p>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
