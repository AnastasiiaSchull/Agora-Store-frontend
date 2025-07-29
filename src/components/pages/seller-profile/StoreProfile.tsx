"use client";

import { Roboto_Condensed } from "next/font/google";
import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import "@/styles/menu-profile.css";
import "@/styles/menu-profile.css";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";

const robotoCondensed = Roboto_Condensed({ subsets: ["latin"], weight: ["400", "600"] });

type StoreProfileProps = {
  storeId: number;
};

function StoreProfile({ storeId }: StoreProfileProps) {
  const locale = useTranslations("AdminBusiness");
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
  const pathname = usePathname();
  const currentLocale = pathname.split("/")[1];
  const router = useRouter();

  const handleNavigation = (url: string) => {
    router.push(url);
    //window.location.href = url; // Принудительно перезагружаем страницу, чтобы меню растягивалось по размеру страницы
  };


  const menuItems = [
    { name: locale("dashboard"), id: "dashboard", href: `/${currentLocale}/seller-profile/stores/${storeId}` },
    {
      name: locale("order"),
      id: "order",
      subItems: [
        { name: locale("newOrders"), id: "newOrders", href: `/${currentLocale}/seller-profile/stores/${storeId}/new-orders` },
        { name: locale("allOrders"), id: "allOrders", href: `/${currentLocale}/seller-profile/stores/${storeId}/orders` },
        { name: locale("newReturns"), id: "newReturns", href: `/${currentLocale}/seller-profile/stores/${storeId}/new-returns` },
        { name: locale("allReturns"), id: "allReturns", href: `/${currentLocale}/seller-profile/stores/${storeId}/returns` },
      ],
    },    
    {
      name: locale("product"),
      id: "product",
      subItems: [
        { name: locale("allProducts"), id: "allProducts", href: `/${currentLocale}/seller-profile/stores/${storeId}/products` },
        { name: "+" + locale("addProduct"), id: "addProduct", href: `/${currentLocale}/seller-profile/stores/${storeId}/add-product` },
      ],
    },
    {
      name: locale("deliveryOptions"),
      id: "deliveryOptions",
      subItems: [
        { name: locale("allOptions"), id: "allOptions", href: `/${currentLocale}/seller-profile/stores/${storeId}/delivery-options` },
        { name: "+" + locale("addOption"), id: "addOption", href: `/${currentLocale}/seller-profile/stores/${storeId}/delivery-options/add` },
      ],
    },
    { name: locale("review"), id: "review", href: `/${currentLocale}/seller-profile/stores/${storeId}/product-reviews` },
  ];

  // Функция для определения, активен ли пункт меню
  const isActive = (href: string) => {
    return pathname === href;
  };

  const isSubMenuActive = (subItems?: { href: string }[]) => {
    return subItems?.some(subItem => isActive(subItem.href));
  };


  return (
    <div className="sidebar">
      {/*<div className={`${robotoCondensed.className} logo`}>LOGO</div>*/}
      <Link href="/" className="logo">
        <Image src="/icons/agora_white.svg" alt="Agora Logo" width={120} height={30}  />
      </Link>
      {menuItems.map((item) => {
        const isCurrentSubMenuOpen = openSubMenu === item.id || isSubMenuActive(item.subItems);
        return (
          <div key={item.id} className="menu-item-container">
            <Link
              href={item.href ?? "#"}
              className={`${robotoCondensed.className} menu-item ${isActive(item.href ?? "#") ? "active" : ""}`}
              onClick={(e) => {
                if (item.subItems) {
                  e.preventDefault();
                  setOpenSubMenu(isCurrentSubMenuOpen ? null : item.id); // Оставляем подменю открытым, если один из его элементов активен
                } else {
                  handleNavigation(item.href ?? "#");
                }
              }}
            >
              {item.name}
              {item.subItems && <span className={`arrow ${isCurrentSubMenuOpen ? "up" : "down"}`}>▼</span>}
            </Link>
            {item.subItems && isCurrentSubMenuOpen && (
              <div className="submenu">
                {item.subItems.map((subItem) => (
                  <Link
                    key={subItem.id}
                    href={subItem.href}
                    className={`submenu-item ${isActive(subItem.href) ? "active" : ""}`}
                    onClick={() => handleNavigation(subItem.href)}
                  >
                    {subItem.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}


export default StoreProfile;
