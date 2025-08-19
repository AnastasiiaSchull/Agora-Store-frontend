"use client";

import { useRouter, usePathname } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import "@/styles/main.css";

const languages = [
  { code: "en", label: "EN", flag: "/icons/flags/gb.svg" },
  { code: "fr", label: "FR", flag: "/icons/flags/fr.svg" },
  { code: "de", label: "DE", flag: "/icons/flags/de.svg" },
  { code: "uk", label: "UA", flag: "/icons/flags/ua.svg" },
];

export default function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();

  const currentLocale = pathname.split("/")[1];
  const [isOpen, setIsOpen] = useState(false);

  const currentLang = languages.find((lang) => lang.code === currentLocale) || languages[0];

  // const changeLanguage = (code: string) => {
  //   router.push(`/${code}${pathname.replace(/^\/[a-z]{2}/, "")}`);
  //   setIsOpen(false);
  // };

  /*const changeLanguage = (code: string) => {
    let targetPath = `/${code}${pathname.replace(/^\/[a-z]{2}/, "")}`;

    if (typeof window !== "undefined") {
      const lastQuery = localStorage.getItem("lastSearchQuery");
      const isSearchPage = pathname.includes("/products/search");

      if (isSearchPage && lastQuery) {
        targetPath += `?query=${encodeURIComponent(lastQuery)}`;
      }
    }

  router.push(targetPath);
  setIsOpen(false);
};*/
  // чтобы не терялись параметры при переключении языка, если таковые передаются
  const changeLanguage = (code: string) => {
    const pathWithoutLocale = pathname.replace(/^\/[a-z]{2}/, "");
    const search = typeof window !== "undefined" ? window.location.search : "";
    const targetPath = `/${code}${pathWithoutLocale}${search}`;

    router.push(targetPath);
    setIsOpen(false);
  };

  return (
    <div className="navbar-lang">
      <div className="language-select-custom" onClick={() => setIsOpen(!isOpen)}>
        <Image src={currentLang.flag} alt={currentLang.label} className="flag-icon" width={24} height={16} />
        <span>{currentLang.label}</span>
      </div>

      {isOpen && (
        <div className="language-options">
          {languages.map((lang) => (
            <div
              key={lang.code}
              className="language-option"
              onClick={() => changeLanguage(lang.code)}
            >
              <Image src={lang.flag} alt={lang.label} className="flag-icon" width={24} height={16} />
              <span>{lang.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}







