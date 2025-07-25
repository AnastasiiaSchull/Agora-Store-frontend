"use client";

import { Roboto_Condensed } from "next/font/google";
import React, { useState } from "react";
import { useTranslations } from "next-intl";
import "@/styles/admin-profile.css";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";

const robotoCondensed = Roboto_Condensed({
  subsets: ["latin"],
  weight: ["400", "600"],
});

function AdminProfile() {
  const locale = useTranslations("AdminPanel");
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
  const pathname = usePathname();
  const currentLocale = pathname.split("/")[1];
  const router = useRouter();

  const handleNavigation = (url: string) => {
    router.push(url);
  };

  const isActive = (href: string) => pathname === href;

  const menuItems = [
    {
      name: locale("dashboard"),
      id: "dashboard",
      href: `/${currentLocale}/admin-profile`,
    },
    {
      name: locale("seller"),
      id: "seller",
      href: `/${currentLocale}/admin-profile/sellers`,
    },
    {
      name: locale("category"),
      id: "category",
      href: `/${currentLocale}/admin-profile/categories`,
      subItems: [
        {
          name: locale("allCategories"),
          id: "listCategories",
          href: `/${currentLocale}/admin-profile/categories`,
        },
        {
          name: "+ " + locale("+addCategory"),
          id: "+ddCategory",
          href: `/${currentLocale}/admin-profile/categories/add`,
        },
      ],
    },
    {
      name: locale("subcategory"),
      id: "subcategory",
      href: `/${currentLocale}/admin-profile/subcategories`,
      subItems: [
        {
          name: locale("allSubcategories"),
          id: "listSubcategories",
          href: `/${currentLocale}/admin-profile/subcategories`,
        },
        {
          name: "+ " + locale("addSubcategory"),
          id: "addSubcategory",
          href: `/${currentLocale}/admin-profile/subcategories/add`,
        },
      ],
    },
    {
      name: locale("discount"),
      id: "discount",
      href: `/${currentLocale}/admin-profile/discounts`,
      subItems: [
        {
          name: locale("allDiscounts"),
          id: "listDiscounts",
          href: `/${currentLocale}/admin-profile/discounts`,
        },
        {
          name: "+ " + locale("addDiscount"),
          id: "addDiscount",
          href: `/${currentLocale}/admin-profile/discounts/add`,
        },
      ],
    },
    {
      name: "Chat",
      id: "chat",
      href: `/${currentLocale}/admin-profile/chat`,
    },
  ];

  return (
    <div className="sidebar">
      <Link href="/" className="logo">
        <Image
          src="/icons/agora.svg"
          alt="Agora Logo"
          width={120}
          height={30}
        />
      </Link>
      {menuItems.map((item) => (
        <div key={item.id} className="menu-item-container">
          <Link
            href={item.href}
            className={`${robotoCondensed.className} menu-item ${
              isActive(item.href) ? "active" : ""
            }`}
            // onClick={() => handleNavigation(item.href)}
            onClick={(e) => {
              if (item.subItems) {
                e.preventDefault();
                setOpenSubMenu(openSubMenu === item.id ? null : item.id);
              } else {
                handleNavigation(item.href);
              }
            }}
          >
            {item.name}
            {item.subItems && (
              <span className="arrow">
                {openSubMenu === item.id ? "▲" : "▼"}
              </span>
            )}
          </Link>
          {item.subItems && openSubMenu === item.id && (
            <div className="submenu">
              {item.subItems.map((sub) => (
                <Link
                  key={sub.id}
                  href={sub.href}
                  className={`submenu-item ${
                    isActive(sub.href) ? "active" : ""
                  }`}
                  onClick={() => handleNavigation(sub.href)}
                >
                  {sub.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default AdminProfile;
