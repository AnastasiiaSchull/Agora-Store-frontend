"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRouter, usePathname } from "next/navigation";
import "@/styles/main.css";
import { fetchCategories } from "@/services/categories";
import VoiceSearchButton from "@/components/ui/VoiceSearchButton";


export function SearchBar() {
  const t = useTranslations("Navbar");
  const router = useRouter();
  const [categories, setCategories] = useState<{ id: number; name: string }[]>([]);
  const [query, setQuery] = useState<{ display: string; actual: string }>({
    display: "",
    actual: "",
  });
  
  const pathname = usePathname();
  const currentLocale = pathname.split("/")[1];
 
  useEffect(() => {
    fetchCategories()
      .then(setCategories)
      .catch((err) => console.error("Ошибка:", err));
  }, []);

  const handleSearch = () => {
    const value = query.actual.trim();
    if (value) {
      router.push(`/${currentLocale}/products/search?query=${encodeURIComponent(value)}`);
    }
  };
  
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
      <input type="text"
            placeholder={t("search")} 
            className="search-input" 
            value={query.display}
            onChange={(e) =>
              setQuery({ display: e.target.value, actual: e.target.value }) // пользователь вручную вводит —используем одно и то же
            }
            onKeyDown={(e) => {
               if (e.key === "Enter") handleSearch();
             }}
           />

      {/* иконка поиска */}
      <Image src="/icons/search.svg" alt="Search" className="search-icon" width={25} height={30}   onClick={handleSearch}
        style={{ cursor: "pointer" }}
      />
      <VoiceSearchButton setQuery={setQuery} />
    </div>
  );
}

