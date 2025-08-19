
import { Roboto_Condensed } from "next/font/google";
import { useTranslations } from "next-intl";
import "@/styles/menu-profile.css";
import Link from "next/link";
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers'


const robotoCondensed = Roboto_Condensed({
  subsets: ["latin"],
  weight: ["400", "600"],
});

function MenuOfShop(req: NextRequest) {
  const locale = useTranslations("AdminBusiness");
  const pathname = req.nextUrl.pathname;
  const localeFromUrl = pathname.split("/")[1];
  const supportedLocales = ["en", "de", "fr", "ua"];
  const currentLocale = supportedLocales.includes(localeFromUrl) ? localeFromUrl : "en";
  
  
  const menuItems = [
    {
      name: locale("dashboard"),
      id: "dashboard",
      href: `/${currentLocale}/seller-profile`,
    },
    {
      name: locale("review"),
      id: "review",
      href: `/${currentLocale}/seller-profile/reviews`,
    },
  ];

  // Функция для определения, активен ли пункт меню
  const isActive = (href: string) => {
    return pathname === href;
  };

  return (
    <div className="sidebar">
      <div className={`${robotoCondensed.className} logo`}>LOGO</div>
      {menuItems.map((item) => {
  
        return (
          <div key={item.id} className="menu-item-container">
            <Link
              href={item.href ?? "#"}
              className={`${robotoCondensed.className} menu-item ${
                isActive(item.href ?? "#") ? "active" : ""
              }`}
             
            >  {item.name}
            </Link>
           
          </div>
        );
      })}
    </div>
  );
}

export default MenuOfShop;
