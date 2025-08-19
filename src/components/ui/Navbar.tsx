"use client";
import Image from "next/image";
import Link from "next/link";
import { SearchBar } from "../ui/SearchBar";
import { NavMenu } from "../ui/NavMenu";
import { useTranslations } from "next-intl";
import "@/styles/main.css";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import UserMenu from "@/components/ui/UserMenu";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getUserRole, RoleResponse } from "@/services/user";
import api from "@/utils/axios";
import Cookies from "js-cookie";

export default function Navbar() {
  const t = useTranslations("Navbar");
  const pathname = usePathname();
  const currentLocale = pathname.split("/")[1];

  const [role, setRole] = useState<string | null>(null);
  const [user, setUser] = useState<RoleResponse>();
  const isLoggedIn = role !== null; // true , значит роль есть - пользователь авторизован

  useEffect(() => {
    const fetchRole = async () => {
      try {
        const jwt = Cookies.get("jwt");
        const response = await api.get("/api/account/get-user-role", {
          withCredentials: true,
          headers: {
            "JWT": `${jwt}`
          }

        });
        if (response.status === 200) {
          let roleData: RoleResponse | null = response.data;

          if (roleData?.role) {
            console.log("roleData", roleData);
            setRole(roleData.role);
            setUser(roleData);
          }
        }
      } catch (error: any) {
        if (error.response?.status === 401) {
          console.warn("Пользователь не авторизован");
        } else {
          console.error("Ошибка при получении роли:", error);
        }
      }
    };

    fetchRole();
  }, []);
  const hideCartAndOrders = role === "Admin" || role === "Seller";

  return (
    <header className="navbar">
      {/* верхний ряд */}
      <div className="navbar-top">
        <div className="navbar-top-group">
          {/* логотип */}
          <Link href="/" className="navbar-logo">
            <Image
              src="/icons/agora.svg"
              alt="Agora Logo"
              width={7.5 * 16} // 7.5rem → 120px
              height={30}
              className="logo-image"
            />
          </Link>

          {/*страна */}
          <div className="navbar-location">
            <Image
              src="/icons/location.svg"
              alt="Location"
              width={20}
              height={20}
            />
            <div>
              <div className="navbar-location-text">{t("deliverTo")}</div>
              <div className="navbar-location-country">{t("country")}</div>
            </div>
          </div>

          {/* поиск */}
          <SearchBar />

          {/* локализация, заказы, профиль, корзина */}
          <div className="navbar-icons">
            <LanguageSwitcher />
            {isLoggedIn && !hideCartAndOrders && (
              <Link
                href={`/${currentLocale}/account/orders`}
                className="navbar-returns"
              >
                {t("returnsOrders")}
              </Link>
            )}
            <UserMenu user={user} />
            {!hideCartAndOrders && (
              <a href={`/${currentLocale}/basket`}>
                <Image
                  src="/icons/cart.svg"
                  alt="Cart"
                  width={30}
                  height={30}
                />
              </a>
            )}
          </div>
        </div>
      </div>
      {/* нижний ряд */}
      <div className="navbar-bottom">
        {/* бургер-меню и All */}
        {/*<div className="navbar-burger">*/}
        {/*  <Image src="/icons/menu.svg" alt="Menu" width={20} height={20} />*/}
        {/*  <span>{t("all")}</span>*/}
        {/*</div>*/}

        {/* навигация */}
        <NavMenu />
      </div>
    </header>
  );
}
