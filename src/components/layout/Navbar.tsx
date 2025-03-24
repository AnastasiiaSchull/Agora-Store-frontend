import Image from "next/image";
import Link from "next/link";
import { SearchBar } from "../ui/SearchBar";
import { NavMenu } from "../ui/NavMenu";
import { useTranslations } from "next-intl";
import "../../styles/main.css";

export default function Navbar() {
  const t = useTranslations("Navbar");

  return (
    <header className="navbar">
      {/* верхний ряд */}
      <div className="navbar-top">
      <div className="navbar-top-group">
      {/* логотип */}
      <Link href="/" className="navbar-logo">
        <Image src="/logo.png" alt="Agora Logo" width={72} height={57}  />
      </Link>

      {/*страна */}
      <div className="navbar-location">
        <Image src="/icons/location.svg" alt="Location" width={20} height={20} />
        <div>
          <div className="navbar-location-text">{t("deliverTo")}</div>
          <div className="navbar-location-country">{t("country")}</div>
        </div>
      </div>

      {/* поиск */}
      <SearchBar />

      {/* локализация, заказы, профиль, корзина */}
      <div className="navbar-icons">
      <div className="navbar-lang">
        <Image src="/icons/globe.svg" alt="Language" width={20} height={20} />
        <span>{t("language")}</span>
      </div>

          <Link href="/" className="navbar-returns">{t("returnsOrders")}</Link>
          <Image src="/icons/user.svg" alt="User" width={24} height={22} />
          <Image src="/icons/cart.svg" alt="Cart" width={30} height={30} />
      </div>
      </div>
      </div>
      {/* нижний ряд */}
      <div className="navbar-bottom">
        {/* бургер-меню и All */}
        <div className="navbar-burger">
          <Image src="/icons/menu.svg" alt="Menu" width={20} height={20} />
          <span>{t("all")}</span>
        </div>

        {/* навигация */}
      <NavMenu />
      </div>
    </header>
  );
}