"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import "@/styles/main.css";

export function SearchBar() {
  const t = useTranslations("Navbar");
  const [categories, setCategories] = useState<{ id: number; name: string }[]>([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("http://localhost:5193/api/categories");
        const data = await response.json();
         // сортируем name по алфавиту
        const sorted = data.sort((a: { name: string }, b: { name: string }) =>
          a.name.localeCompare(b.name)
        );

      setCategories(sorted);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
  
    fetchCategories();
  }, []);

  return (
    <div className="search-bar">
    {/* выпадающий список категорий */}
    <div className="search-dropdown">
      <select className="search-category">
        <option value="all">{t("all")}</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>
      </div>

      {/* поле ввода */}
      <input type="text" placeholder={t("search")} className="search-input" />

      {/* иконка поиска */}
      <Image src="/icons/search.svg" alt="Search" className="search-icon" width={25} height={30} />
    </div>
  );
}

