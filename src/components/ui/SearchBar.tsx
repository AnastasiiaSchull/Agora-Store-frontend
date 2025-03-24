import Image from "next/image";
import { useTranslations } from "next-intl";
import "../../styles/main.css";

export function SearchBar() {
  const t = useTranslations("Navbar");

  return (
    <div className="search-bar">
      {/* выпадающий список категорий */}
      <div className="search-dropdown">
        <span className="search-category" >{t("all")}</span>
        <Image src="/icons/arrow-down.svg" alt="Dropdown" width={12} height={7} />
      </div>

      {/* поле ввода */}
      <input type="text" placeholder={t("search")} className="search-input" />

      {/* иконка поиска */}
      <Image src="/icons/search.svg" alt="Search" className="search-icon" width={25} height={30} />
    </div>
  );
}

