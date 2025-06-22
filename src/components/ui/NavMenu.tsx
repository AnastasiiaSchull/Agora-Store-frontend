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
    { key: "todaysDeals", href: "/todays-deals" },
    { key: "buyAgain", href: "/buy-again" },
    { key: "customerService", href: "/customer-service" },
    { key: "giftCards", href: "/gift-cards" },
    { key: "sell", href: "/sell" },
    { key: "browsingHistory", href: "/browsing-history" },
    { key: "registry", href: "/registry" },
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
        <Link key={item.key} href={`/${locale}${item.href}`}>
          {t(item.key)}
        </Link>
      ))}
    </nav>
  );
}
