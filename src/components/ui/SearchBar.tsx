"use client";

import React, {useEffect, useState} from "react";
import Image from "next/image";
import {useTranslations} from "next-intl";
import {useRouter, usePathname} from "next/navigation";
import "@/styles/main.css";
import {fetchCategories} from "@/services/categories";
import VoiceSearchButton from "@/components/ui/VoiceSearchButton";
import {Search} from "lucide-react";
import FindByImage from "@/components/ui/FindByImage";


export function SearchBar() {
    const t = useTranslations("Navbar");
    const router = useRouter();
    const [isSearchPage, setIsSearchPage] = useState<boolean>();
    const [categories, setCategories] = useState<{ id: number; name: string }[]>([]);
    const [query, setQuery] = useState<{ display: string; actual: string }>({
        display: "",
        actual: "",
    });

    const pathname = usePathname();
    const currentLocale = pathname.split("/")[1];
    const [isClicked, setIsClicked] = useState(false);



    useEffect(() => {
        fetchCategories()
            .then(setCategories)
            .catch((err) => console.error("Ошибка:", err));
        if (pathname.search("products/search") > 0) {
            setIsSearchPage(true);
        } else {
            setIsSearchPage(false);
        }
    }, []);


    const handleSearch = () => {
        setIsClicked(true);
        setTimeout(() => setIsClicked(false), 150);

        const value = query.actual.trim();
        if (value) {
            router.push(`/${currentLocale}/products/search?query=${encodeURIComponent(value)}`);
        }
    };


    const [selectedCategoryName, setSelectedCategoryName] = useState("all");
    const handleCategoryChange = (name: string) => {
        setSelectedCategoryName(name);
        if (name !== "all") {
            router.push(`/${currentLocale}/products/search?query=${encodeURIComponent(name)}`);
        } else {

        }
    };
    return (
        <div className="search-bar">
            {/* выпадающий список категорий */}
            <div className="search-dropdown">
                <select
                    className="search-category"
                    value={selectedCategoryName}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    style={{width: `${selectedCategoryName.length + 3}ch`}} // ширина адаптируется под слово
                >
                    <option value="all">{t("all")}</option>

                    {categories.map((cat) => (
                        <option key={cat.id} value={cat.name}>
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
                       setQuery({display: e.target.value, actual: e.target.value}) // пользователь вручную вводит —используем одно и то же
                   }
                   onKeyDown={(e) => {
                       if (e.key === "Enter") handleSearch();
                   }}
            />

            {/* иконка поиска */}
            <button
                className={`search-button ${isClicked ? "clicked" : ""}`}
                onClick={handleSearch}
                type="button"
                title="Search"
            >
                <Search size={23} strokeWidth={2}/>
            </button>

            <VoiceSearchButton setQuery={setQuery}/>
            {isSearchPage ? <FindByImage /> : null}

        </div>
    );
}

