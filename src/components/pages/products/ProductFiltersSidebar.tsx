"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { fetchBrandsBySubcategoryOrCategory } from "@/services/products";
import PriceFilter from "@/components/ui/PriceFilter";
import { useRouter, useSearchParams } from "next/navigation";
import { fetchCategories, fetchSubcategories } from "@/services/categories";
import { Star, FunnelX } from "lucide-react";
import api from "@/utils/axios";

export default function ProductFiltersSidebar() {
  const t = useTranslations("ProductFilters");
  const [brands, setBrands] = useState<{ id: number; name: string }[]>([]);
  const [showAll, setShowAll] = useState(false);
  const [minRating, setMinRating] = useState(4.0);
  const COUNT = 6;
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [resetClicked, setResetClicked] = useState(false);
  const [resetTriggered, setResetTriggered] = useState(false);

  useEffect(() => {
    const selected = searchParams.getAll("brands");
    setSelectedBrands(selected);
  }, [searchParams]);

  useEffect(() => {
    const loadBrands = async () => {
      try {
        const [subcategories, categories] = await Promise.all([
          api.get("/api/subcategories").then((res) => res.data),
          api.get("/api/categories").then((res) => res.data),
        ]);

        const query = (searchParams.get("query") ?? "").toLowerCase().trim();

        // сначала точное совпадение с подкатегорией
        const matchedSub = subcategories.find(
          (s: any) => s.name?.toLowerCase().trim() === query
        );

        // потом точное совпадение с категорией
        const matchedCat = categories.find(
          (c: any) => c.name?.toLowerCase().trim() === query
        );

        // если точных нет , ищем частичное
        const fallbackSub = subcategories.find((s: any) =>
          s.name?.toLowerCase().includes(query)
        );

        const fallbackCat = categories.find((c: any) =>
          c.name?.toLowerCase().includes(query)
        );

        if (matchedSub) {
          const response = await api.get(
            `/api/brands/by-subcategory-or-category?subcategoryId=${matchedSub.id}`
          );
          setBrands(response.data);
        } else if (matchedCat) {
          const response = await api.get(
            `/api/brands/by-subcategory-or-category?categoryId=${matchedCat.id}`
          );
          setBrands(response.data);
        } else if (fallbackSub) {
          const response = await api.get(
            `/api/brands/by-subcategory-or-category?subcategoryId=${fallbackSub.id}`
          );
          setBrands(response.data);
        } else if (fallbackCat) {
          const response = await api.get(
            `/api/brands/by-subcategory-or-category?categoryId=${fallbackCat.id}`
          );
          setBrands(response.data);
        } else {
          setBrands([]);
        }
      } catch (err) {
        console.error("Error loading brands:", err);
        setBrands([]);
      }
    };

    loadBrands();
  }, [searchParams]);

  const handleRatingFilter = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("minRating", minRating.toString());
    params.set("page", "1");
    router.push(`?${params.toString()}`);
    setResetClicked(false);
  };

  const toggleBrand = (brandId: number) => {
    const params = new URLSearchParams(searchParams.toString());
    const current = params.getAll("brands"); // поддержка множественного выбора
    if (current.includes(brandId.toString())) {
      params.delete("brands");
      current
        .filter((id) => id !== brandId.toString())
        .forEach((id) => params.append("brands", id));
    } else {
      current.push(brandId.toString());
      params.delete("brands");
      current.forEach((id) => params.append("brands", id));
    }
    params.set("page", "1");
    router.push(`?${params.toString()}`);
    setResetClicked(false);
  };

  const visibleBrands = showAll ? brands : brands.slice(0, COUNT);

  const handleResetFilters = () => {
    const params = new URLSearchParams(searchParams.toString());

    params.delete("brands");
    params.delete("minRating");
    params.delete("minPrice");
    params.delete("maxPrice");
    params.delete("page");

    router.push(`?${params.toString()}`);
    setResetClicked(true);
    setResetTriggered(true);
  };

  useEffect(() => {
    if (resetTriggered) {
      setMinRating(4.0);
    }
  }, [resetTriggered]);

  return (
    <aside className="product-filters-sidebar">
      {/* price */}

      <PriceFilter
        setResetClicked={setResetClicked}
        resetTriggered={resetTriggered}
        setResetTriggered={setResetTriggered}
      />

      {/* brands */}
      <div className="filter-section">
        <h3 className="filter-section-title">{t("brands")}</h3>
        <ul className="brand-list">
          {visibleBrands.map((brand) => (
            <li key={brand.id} className="brand-item">
              <input
                type="checkbox"
                id={`brand-${brand.id}`}
                checked={selectedBrands.includes(brand.id.toString())}
                onChange={() => toggleBrand(brand.id)}
              />
              <label htmlFor={`brand-${brand.id}`}>{brand.name}</label>
            </li>
          ))}
        </ul>
        {brands.length > COUNT && (
          <button
            onClick={() => setShowAll((prev) => !prev)}
            className="see-more-btn"
            style={{
              fontSize: "12px",
              marginTop: "8px",
              color: "#1a73e8",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
            }}
          >
            {showAll ? "▲ See less" : "▼ See more"}
          </button>
        )}
      </div>

      {/* Rating filter */}
      <div className="filter-section">
        <h3 className="filter-section-title">{t("customerReviews")}</h3>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span>
            {" "}
            <Star size={20} strokeWidth={0} color="#FACC15" fill="#FACC15" />
          </span>
          <input
            type="number"
            min="0"
            max="5"
            step="0.1"
            value={minRating}
            onChange={(e) => setMinRating(parseFloat(e.target.value))}
            style={{
              width: "50px",
              height: "30px",
              padding: "4px",
              border: "1px solid #ccc",
              fontSize: "14px",
            }}
          />
          <button onClick={handleRatingFilter} className="price-ok-button">
            Ok
          </button>
        </div>
      </div>
      <div style={{ marginTop: "20px" }}>
        <button
          onClick={handleResetFilters}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "transparent",
            border: "none",
            fontSize: "14px",
            fontWeight: 600,
            color: resetClicked ? "#c0c0c0" : "#000",
            cursor: "pointer",
            padding: "6px 10px",
            fontFamily: "'Roboto Condensed', sans-serif",
          }}
        >
          <FunnelX
            size={20}
            strokeWidth={2}
            color={resetClicked ? "#c0c0c0" : "#000"}
          />
          {t("ResetFilters")}
        </button>
      </div>
    </aside>
  );
}
