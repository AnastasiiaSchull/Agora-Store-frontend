"use client";

import { useState, useEffect } from "react";
import FiltrationButton from "@/components/ui/FiltrationButton";
import "@/styles/profile.css";
import { useTranslations } from "next-intl";

interface FilterOption {
    value: string;
    label: string;
  }
  
  interface Props {
    onFilterChange: (field: string, value: string) => void;
    options: FilterOption[];
  }

  export default function FiltrationPanel({ onFilterChange, options }: Props) {
    /*const [selectedOption, setSelectedOption] = useState("name");*/
    const [selectedOption, setSelectedOption] = useState(options[0]?.value || "");
    const [inputValue, setInputValue] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const [activeField, setActiveField] = useState<"select" | "input" | null>(null);
    const locale = useTranslations("AdminBusiness");

    // обновляет родительский компонент при изменении фильтра
    useEffect(() => {
        onFilterChange(selectedOption, inputValue);
    }, [selectedOption, inputValue, onFilterChange]);

    return (
        <div>
            <FiltrationButton onClick={() => setIsOpen(true)} />

            {isOpen && (
                <>
                    <div className="overlay" onClick={() => setIsOpen(false)} />

                    <div className="filtration-panel">
                        <button className="close-button" onClick={() => setIsOpen(false)}>
                            ×
                        </button>

                        <form className="fields">
                            <div className="field">
                                <div className="field-label">{locale("COLUMN")}</div>
                                <select
                                    value={selectedOption}
                                    onChange={(e) => setSelectedOption(e.target.value)}
                                    onFocus={() => setActiveField("select")}
                                    onBlur={() => setActiveField(null)}
                                    className={`field-input ${activeField === "select" ? "active" : ""}`}
                                >
                                    {options.map((opt) => (
                                        <option key={opt.value} value={opt.value}>
                                            {opt.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="field">
                                <div className="field-label">{locale("VALUE")}</div>
                                <input
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onFocus={() => setActiveField("input")}
                                    onBlur={() => setActiveField(null)}
                                    placeholder="Enter value"
                                    className={`field-input ${activeField === "input" ? "active" : ""}`}
                                />
                            </div>
                        </form>
                    </div>
                </>
            )}
        </div>
    );
}
