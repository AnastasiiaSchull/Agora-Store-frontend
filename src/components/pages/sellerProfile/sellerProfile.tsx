"use client";

import { Roboto_Condensed } from "next/font/google";
import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import "@/styles/menuProfile.css";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const robotoCondensed = Roboto_Condensed({ subsets: ["latin"], weight: ["400", "600"] });

function AdminPageBusiness() {
  const locale = useTranslations("AdminBusiness");
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
  const [stores, setStores] = useState<{ name: string; id: string }[]>([]);
  const pathname = usePathname();
  const currentLocale = pathname.split("/")[1];
  const router = useRouter(); 

  const handleNavigation = (url: string) => {
    router.push(url); 
    window.location.href = url; // Принудительно перезагружаем страницу, чтобы меню растягивалось по размеру страницы
  };

  // fetch для магазинов
  /*useEffect(() => {    
    fetch("/api/stores")
      .then((response) => response.json())
      .then((data) => {
        setStores(data);
      })
      .catch((error) => console.error("Error fetching stores:", error));
  }, []);*/

  // заменить useEffect на fetch для магазинов:
  useEffect(() => {
    setStores([
      { name: "Store1", id: "1" },
      { name: "Store2", id: "2" },
    ]);
  }, []);

  const menuItems = [
    { name: locale("dashboard"), id: "dashboard", href: `/${currentLocale}/seller-profile` },
    {
      name: locale("mystores"),
      id: "mystores",
      subItems: [
        ...stores.map((store) => ({
          name: store.name,
          id: store.id,
          href: `/${currentLocale}/stores/${store.id}`, 
        })),
        { name: locale("addStore"), id: "addstore", href: `/${currentLocale}/stores/add` },
      ],
    },
    { name: locale("review"), id: "review", href: `/${currentLocale}/seller-review` },
  ];

  return (
    <div className="sidebar">
      <div className={`${robotoCondensed.className} logo`}>LOGO</div>
      {menuItems.map((item) => (
        <div key={item.id} className="menu-item-container">
          <Link
            href={item.href || "#"}
            className={`${robotoCondensed.className} menu-item ${activeMenu === item.id ? "active" : ""}`}
            onClick={(e) => {
              if (item.subItems) {
                e.preventDefault();
                setOpenSubMenu(openSubMenu === item.id ? null : item.id); 
              } else {
                setActiveMenu(item.id);                
                handleNavigation(item.href);
              }
            }}
          >
            {item.name}
            {item.subItems && <span className={`arrow ${openSubMenu === item.id ? "up" : "down"}`}>▼</span>}
          </Link>
          {item.subItems && openSubMenu === item.id && (
            <div className="submenu">
              {item.subItems.map((subItem) => (
                <Link
                  key={subItem.id}
                  href={subItem.href}
                  className={`submenu-item ${activeMenu === subItem.id ? "active" : ""}`}
                  onClick={() => {
                    setActiveMenu(subItem.id);
                    handleNavigation(subItem.href);
                  }}
                >
                  {subItem.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default AdminPageBusiness;
