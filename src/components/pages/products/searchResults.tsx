"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { categoryMap } from "@/utils/category-map"; 
import { searchProductsByName, fetchAllProducts } from "@/services/products";
import Fuse from "fuse.js";
import type { Product } from "@/types/product";

export default function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("query");
  const [products, setProducts] = useState<Product[]>([]);
  const translate = useTranslations("Search");
  const tCategories= useTranslations("Categories");
  const mappedQuery = categoryMap[query ?? ""] ?? query;

  useEffect(() => {
    const loadProducts = async () => {
      if (!query) return;
  
      const trySearch = async (searchText: string) => {
        try {
          const data = await searchProductsByName(searchText);
          if (data.length > 0) {
            setProducts(data);
            return true;
          }
          // если пришёл пустой массив — не считается найденным
        return false;
        } catch (err) {
          console.warn("Ошибка поиска:", err);
          return false; //при ошибке, продолжаем
        }
      };
  
      // сначала пробуем найти товары mappedQuery
      const found = await trySearch(mappedQuery!);
  
      if (!found && mappedQuery) {
        //потом без пробелов
        const noSpaces = mappedQuery.replace(/\s/g, "");
        const retryFound = await trySearch(noSpaces);
  
        if (!retryFound) {
          //если всё ещё пусто , то fuzzy
          try {
            const allData = await fetchAllProducts();
             //товары, начинающиеся с запроса
            const directMatch = allData.filter(p =>
              p.name?.toLowerCase().startsWith(mappedQuery.toLowerCase())
            );

            if (directMatch.length > 0) {
              setProducts(directMatch);
              return;
            }

            const fuse = new Fuse<Product>(allData, {
              keys: ["name", "brand.name", "subcategory.name", "category.name"],
              includeScore: true, 
              threshold: 0.4, 
              distance: 200,     
              ignoreLocation: true 
            });
  
            let fuzzyResults = fuse.search(mappedQuery);

            if (fuzzyResults.length === 0 && mappedQuery) {
              const noSpaces = mappedQuery.replace(/\s/g, "");
              fuzzyResults = fuse.search(noSpaces); // пробуем без пробелов
            }
          // если всё равно ничего, тоищем каждое слово отдельно
          if (fuzzyResults.length === 0) {
            const parts = mappedQuery.split(" ");
            const partialMatches = allData.filter(p =>
              parts.some(part =>
                p.name?.toLowerCase().includes(part) ||
                p.brand?.name?.toLowerCase().includes(part) ||
                p.category?.name?.toLowerCase().includes(part) ||
                p.subcategory?.name?.toLowerCase().includes(part)
              )
            );
            if (partialMatches.length > 0) {
              setProducts(partialMatches);
              return;
            }
          }
            setProducts(fuzzyResults.map(res => res.item));
          } catch (fuzzyErr) {
            console.error("Ошибка fuzzy-поиска:", fuzzyErr);
          }
        }
      }
    };
  
    loadProducts();
  }, [query]);
  
   return (
    <div style={{ padding: "20px" }}>
     <h1>{translate("resultsFor")}: "{
      tCategories.has(query ?? "") 
      ? tCategories(query ?? "") 
      : query
    }"
    </h1>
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
