"use client";

import { useEffect, useState } from "react";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";
import { useTranslations } from "next-intl";
import { useRouter, useSearchParams } from "next/navigation";

export default function PriceFilter({
  setResetClicked,
  resetTriggered,
  setResetTriggered,
}: {
  setResetClicked: (val: boolean) => void;
  resetTriggered: boolean;
  setResetTriggered: (val: boolean) => void;
}) {
  const [range, setRange] = useState<[number, number]>([3, 910]);
  const t = useTranslations("ProductFilters");
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleChange = (value: number | number[]) => {
    if (Array.isArray(value)) {
      setRange([value[0], value[1]]);
    }
  };

  const applyPriceFilter = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("minPrice", range[0].toString());
    params.set("maxPrice", range[1].toString());
    params.set("page", "1"); // сбросить на первую страницу
    router.push(`?${params.toString()}`);
    setResetClicked(false);
  };
  useEffect(() => {
    if (resetTriggered) {
      setRange([3, 910]); //сбрасываем бегунок
      setResetTriggered(false);
    }
  }, [resetTriggered]);
  return (
    <div className="filter-section">
      <h3 className="filter-section-title">{t("price")}</h3>
      <div className="filter-price-row">
        <div className="filter-price-inputs">
          <input type="text" value={range[0]} readOnly />
          <span>–</span>
          <input type="text" value={range[1] + "+"} readOnly />
        </div>

        <button className="price-ok-button" onClick={applyPriceFilter}>
          Ok
        </button>
      </div>
      <Slider
        range
        min={1}
        max={2050}
        value={range}
        onChange={handleChange}
        allowCross={false}
        styles={{
          track: { backgroundColor: "#facc15", height: 6 },
          rail: { backgroundColor: "#fef9c3", height: 6 },
          handle: {
            borderColor: "#facc15",
            backgroundColor: "#facc15",
            boxShadow: "0 0 4px rgba(0,0,0,0.2)",
            width: 18,
            height: 18,
            marginTop: -6,
          },
        }}
      />
    </div>
  );
}
