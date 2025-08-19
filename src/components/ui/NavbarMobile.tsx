"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SearchBar } from "../ui/SearchBar";
import { useTranslations } from "next-intl";
import MobileMenu from "./MobileMenu";
import { NavMenu } from "./NavMenu";
import "@/styles/main.css";
import { getUserRole, RoleResponse } from "@/services/user";
import api from "@/utils/axios";

export default function NavbarMobile() {
  const t = useTranslations("Navbar");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [role, setRole] = useState<string | null>(null);
  const [user, setUser] = useState<RoleResponse>();

  useEffect(() => {
    const fetchRole = async () => {
      try {
      const response = await api.get("/api/account/get-user-role", {
        withCredentials: true,
      });
      if(response.status === 200){
        let roleData: RoleResponse | null = response.data;
        if(roleData?.role){
          setRole(roleData.role);
          setUser(roleData);
        }
      } 
      }  catch (error: any) {
      if (error.response?.status === 401) {
        console.warn("Пользователь не авторизован");
      } else {
        console.error("Ошибка при получении роли:", error);
      }
    }
    };

    fetchRole();
  }, []);

  return (
    <header className="navbar-mobile">
      {/* логотип и бургер */}
      <div className="navbar-mobile-top">
        <Link href="/" className="navbar-logo">
          <Image
            src="/icons/agora.svg"
            alt="Agora Logo"
            width={100}
            height={30}
          />
        </Link>

        <button
          className="burger-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <Image src="/icons/menu.svg" alt="Menu" width={24} height={24} />
        </button>
      </div>
      <br></br>
      <SearchBar />
      {/* нижний ряд */}
      <div className="navbar-bottom">
        {/* бургер-меню и All */}
        <div className="navbar-burger">
          {/*<Image src="/icons/menu.svg" alt="Menu" width={20} height={20} />*/}
          {/*<span>{t("all")}</span>*/}
          <NavMenu />
        </div>
      </div>
      {isMenuOpen && (
        <MobileMenu onClose={() => setIsMenuOpen(false)} role={role} user={user}/>
      )}
    </header>
  );
}
