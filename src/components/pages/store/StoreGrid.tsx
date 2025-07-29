"use client";

import { useEffect, useState } from "react";
import { ProductCard } from "@/components/ui/ProductCard";
import type { Product } from "@/types/product";
import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { StoreHero } from "./StoreHero";
import { useTranslations } from "next-intl";
import Spinner from "@/components/ui/Spinner";
import { useSearchParams, useRouter } from "next/navigation";
import { PaginationWithLinks } from "@/components/ui/pagination";
import api from "@/utils/axios";

type Props = {
  id: string; // storeId
};

export default function StoreGrid({ id }: Props) {
  const [products, setProducts] = useState<Product[]>([]);
  const [storeName, setStoreName] = useState("");
  const [storeDescription, setStoreDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const t = useTranslations("StorePage");

  const searchParams = useSearchParams();
  const page = parseInt(searchParams.get("page") || "1");
  const [pageSize, setPageSize] = useState(15); // по умолчанию 15

  const paginatedProducts = products.slice(
    (page - 1) * pageSize,
    page * pageSize
  );
  const totalCount = products.length;

  useEffect(() => {
    async function fetchStoreData() {
      try {
        const res = await api.get(`/api/stores/${id}/with-products`);
        const data = await res.data;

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

  useEffect(() => {
    function updatePageSize() {
      const width = window.innerWidth;
      if (width <= 768) {
        setPageSize(8); // mobile
      } else {
        setPageSize(15); // desktop
      }
    }

    updatePageSize(); // при первом рендере
    window.addEventListener("resize", updatePageSize); // при изменении размера окна

    return () => {
      window.removeEventListener("resize", updatePageSize);
    };
  }, []);

  if (loading) return <Spinner fullScreen />;

  return (
    <div>
      <StoreHero />
      <div>
        <h1>{storeName.toUpperCase()}</h1>
        <p>{storeDescription}</p>
        <h1>{t("ourProducts")}</h1>
        <div className="product-grid-similar">
          {paginatedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
      <div style={{ width: "100%", textAlign: "center", marginTop: "20px" }}>
        <div style={{ display: "inline-block" }}>
          <PaginationWithLinks
            page={page}
            pageSize={pageSize}
            totalCount={totalCount}
            pageSearchParam="page"
          />
        </div>
      </div>
      <Footer />
    </div>
  );
}
