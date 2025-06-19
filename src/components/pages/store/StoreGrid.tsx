"use client";

import { useEffect, useState } from "react";
import { ProductCard } from "@/components/ui/ProductCard";
import type { Product } from "@/types/product";
import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { StoreHero } from "./StoreHero";
import { useTranslations } from "next-intl";
import Spinner from "@/components/ui/Spinner";

type Props = {
  id: string; // storeId
};

export default function StoreGrid({ id }: Props) {
  const [products, setProducts] = useState<Product[]>([]);
  const [storeName, setStoreName] = useState("");
  const [storeDescription, setStoreDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const t = useTranslations("StorePage");

  useEffect(() => {
    async function fetchStoreData() {
      try {
        const res = await fetch(
          `http://localhost:5193/api/stores/${id}/with-products`
        );
        if (!res.ok) {
          const errorText = await res.text();
          console.error("Ошибка :", errorText);
          return;
        }
        const data = await res.json();
        console.log("товары:", data.products);
 
          console.log("данные:", data);
          console.log("1й товар:", data.products?.[0]);

        setStoreName(data.store.name);
        setStoreDescription(data.store.description);
        setProducts(data.products);
      } catch (err) {
        console.error("Ошибка загрузки магазина:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchStoreData();
  }, [id]);

  if (loading) return <Spinner fullScreen />;

  return (
    <div>
          <Navbar />          
          <StoreHero />
    <div>
      <h1>{storeName.toUpperCase()}</h1>
      <p>{storeDescription}</p>
      <h1>{t("ourProducts")}</h1>
      <div className="product-grid-similar">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
      <Footer />
    </div>
  );
}
