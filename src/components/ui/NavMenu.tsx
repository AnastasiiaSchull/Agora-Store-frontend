import { useTranslations } from "next-intl";
import "../../styles/main.css";

export function NavMenu() {
  const t = useTranslations("Navbar");

  const navItems = [
    "todaysDeals",
    "buyAgain",
    "customerService",
    "giftCards",
    "sell",
    "browsingHistory",
    "registry"
  ];

  return (
    <nav className="nav-menu">
      {navItems.map((item) => (
        <span key={item}>{t(item)}</span>
      ))}
    </nav>
  );
}
