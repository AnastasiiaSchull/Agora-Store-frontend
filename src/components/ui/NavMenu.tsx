import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import Link from "next/link";
import "@/styles/main.css";

export function NavMenu() {
  const t = useTranslations("Navbar");
  const locale = useLocale();

  const navItems = [
    { key: "todaysDeals", href: "/todays-deals" },
    { key: "buyAgain", href: "/buy-again" },
    { key: "customerService", href: "/customer-service" },
    { key: "giftCards", href: "/gift-cards" },
    { key: "sell", href: "/sell" },
    { key: "browsingHistory", href: "/browsing-history" },
    { key: "registry", href: "/registry" }
  ];

  return (
    <nav className="nav-menu">
      {navItems.map((item) => (
        <Link key={item.key} href={`/${locale}${item.href}`}>
          {t(item.key)}
        </Link>
      ))}
    </nav>
  );
}
