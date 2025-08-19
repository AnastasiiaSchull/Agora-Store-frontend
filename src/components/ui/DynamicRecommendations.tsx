"use client";

import { useEffect, useState } from "react";
import { getRecommendedProducts, fetchAllProducts } from "@/services/products";
import Cookies from "js-cookie";
import "@/styles/main.css";
import { RecommendationCard } from "@/components/ui/RecommendationCard";
import type { Product } from "@/types/product";
import { useTranslations } from "next-intl";
import Spinner from "@/components/ui/Spinner";
import "@/styles/spinner.css";
import { fetchDiscounts } from "@/services/admin-profile";
import type { Discount } from "@/types/admin-profile";
import api from "@/utils/axios";

export default function DynamicRecommendations() {
  const [products, setProducts] = useState<Product[]>([]);
  const [discounts, setDiscounts] = useState<Discount[]>([]);
  const [loading, setLoading] = useState(true);
  const t = useTranslations("Recommendations");

  useEffect(() => {
    async function loadDiscounts() {
      const res = await api.get("/api/discount");
      setDiscounts(res.data);
    }
    loadDiscounts();
  }, []);

  const getDiscountForProduct = (product: Product): Discount | null => {
    return (
      discounts.find((d) => d.products?.some((p) => p.id === product.id)) ??
      discounts.find((d) =>
        d.subcategories?.some((s) => s.id === product.subcategoryId)
      ) ??
      discounts.find((d) =>
        d.categories?.some((c) => c.id === product.categoryId)
      ) ??
      discounts.find((d) => d.brands?.some((b) => b.id === product.brandId)) ??
      discounts.find((d) => d.allProducts) ??
      null
    );
  };

  useEffect(() => {
    const queries: string[] = JSON.parse(
      localStorage.getItem("recentSearches") || "[]"
    );
    const basket: number[] = JSON.parse(Cookies.get("basket") || "[]");

    const fetchData = async () => {
      try {
        if (queries.length === 0 && basket.length === 0) {
          // если нет данных, то показываем первые 8 товаров
          let all;
          const response = await api.get("/api/products/all");
          all = response.data;
          setProducts(all.slice(0, 8));
        } else {
          let recommended: Product[];
          const response = await api.post("/api/products/recommendations", {
            queries,
            basket,
          });
          recommended = response.data;
          setProducts(recommended.slice(0, 8));
        }
      } catch (error) {
        console.error("Ошибка загрузки рекомендаций:", error);
        setProducts([]);
      } finally {
        setLoading(false); //загрузка завершена
      }
    };

    fetchData();
  }, []);

  return (
    <section id="recommendations" className="recommendations">
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <h2 className="recommendations-title">{t("title")}</h2>
        <div className="spinner-inline-right">
          {loading && <Spinner size="small" />}
        </div>
      </div>
      {loading ? (
        <p></p>
      ) : products.length === 0 ? (
        <p>No recommendations</p>
      ) : (
        <div className="recommendations-grid">
          {products.map((product, index) => {
            const discount = getDiscountForProduct(product);
            return (
              <div key={product.id}>
                <RecommendationCard
                  key={product.id}
                  id={product.id}
                  title={product.name || "Unnamed Product"}
                  image={product.imagePath ?? "/default-product.png"}
                  rating={product.rating || 0}
                  price={`$${product.price ?? "0.00"}`}
                  product={product}
                  discount={discount}
                />
                {/* отступ после каждых 4 карточек */}
                {(index + 1) % 4 === 0 && (
                  <div style={{ marginBottom: "36px" }} />
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
