import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import Link from "next/link";
import "@/styles/main.css";
import { useEffect, useState } from "react";
import api from "@/utils/axios";

export function NavMenu() {
  const t = useTranslations("Navbar");
  const locale = useLocale();
  const [isMobile, setIsMobile] = useState(false);
  const [role, setRole] = useState<string | null>(null);

  const navItems = [
    { key: "todaysDeals", href: "/" },
    { key: "buyAgain", href: "/account/orders", auth: true },
    { key: "customerService", href: "/account", auth: true },
    { key: "giftCards", href: "/account/gift-card/buy", auth: true },
    { key: "sell", href: "/register-business" },
    { key: "browsingHistory", href: "/#recommendations" },
    { key: "registry", href: "/account/shopping-list", auth: true },
  ];

  useEffect(() => {
    const fetchRole = async () => {
      try {
        const res = await api.get("/api/account/get-user-role", {
          withCredentials: true,
        });
        setRole(res.data?.role ?? null);
      } catch {
        setRole(null); // если ошибка,то неавторизован
      }
    };
    fetchRole();
  }, []);

  const getHref = (item: any) => {
    if (item.auth && (!role || role !== "Customer")) {
      return "/";
    }
    return `/${locale}${item.href}`;
  };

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
        <a
          key={item.key}
          href={getHref(item)}
          className={
            item.href === "/" || (item.auth && (!role || role !== "Customer"))
              ? "no-cursor"
              : ""
          }
        >
          {t(item.key)}
        </a>
      ))}
    </nav>
  );
}
