"use client";

import { useState } from "react";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";

export default function PriceFilter() {
  const [range, setRange] = useState<[number, number]>([3, 910]);

  const handleChange = (value: number | number[]) => {
    if (Array.isArray(value)) {
      setRange([value[0], value[1]]);
    }
  };

  return (
    <div className="filter-section">
      <h3 className="filter-section-title">Price</h3>
        <div className="price-row">
            <p className="price-range-text">
              {range[0]} € – {range[1]} € and more
            </p>
            <button
                className="price-ok-button"
                style={{
                    marginTop: "12px",
                    backgroundColor: "black",
                    color: "white",
                    padding: "6px 12px",
                    border: "none",
                    fontSize: "14px",
                    cursor: "pointer",
                }}
                >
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
