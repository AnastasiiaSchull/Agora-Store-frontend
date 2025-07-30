import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import Link from "next/link";
import "@/styles/main.css";
import { useEffect, useState } from "react";

export function NavMenu() {
  const t = useTranslations("Navbar");
  const locale = useLocale();
  const [isMobile, setIsMobile] = useState(false);

  const navItems = [
    { key: "todaysDeals", href:"#" }, 
    { key: "buyAgain", href: "/account/orders" },
    { key: "customerService", href: "/account" },
    { key: "giftCards", href: "/account/gift-card/buy" },
    { key: "sell", href: "/register-business" },
    { key: "browsingHistory", href: "/#recommendations"}, 
    { key: "registry", href: "/account/shopping-list" },
  ];

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize(); // чтобы установить начальное значение
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const itemsToRender = isMobile ? navItems.slice(0, 3) : navItems;

  return (
    <nav className="nav-menu">
      {itemsToRender.map((item) => (
        <a key={item.key} href={`/${locale}${item.href}`}>
          {t(item.key)}
        </a>
      ))}
    </nav>
  );
}
