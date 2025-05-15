"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { fetchBrands } from "@/services/products";
import  PriceFilter  from "@/components/ui/PriceFilter";

export default function ProductFiltersSidebar() {
  const t = useTranslations("ProductFilters");
  const [brands, setBrands] = useState<{ id: number; name: string }[]>([]);
  const [showAll, setShowAll] = useState(false);

  const COUNT = 6;

  useEffect(() => {
    fetchBrands()
      .then(setBrands)
      .catch((err) => console.error("Error loading brands:", err));
  }, []);

const visibleBrands = showAll ? brands : brands.slice(0, COUNT);
  return (
    <aside className="product-filters-sidebar">
      {/* price */}
      
      {/* <div className="filter-section">
        <h3 className="filter-section-title">{t("price")}</h3>
        <div className="price-inputs">
          <input type="number" className="price-input" defaultValue={3} />
          <span>–</span>
          <input type="text" className="price-input" defaultValue="910+" />
          <button className="price-ok-button">Ok</button>
        </div>
      </div> */}

      <PriceFilter />

      {/* brands */}
         <div className="filter-section">
        <h3 className="filter-section-title">{t("brands")}</h3>
        <ul className="brand-list">
          {visibleBrands.map((brand) => (
            <li key={brand.id} className="brand-item">
      <input type="checkbox" id={`brand-${brand.id}`} />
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
      {/* customerReviews */}
      <div className="filter-section">
        <h3 className="filter-section-title">{t("customerReviews")}</h3>
        <p>⭐ 4.2</p>
      </div>
    </aside>
  );
}
