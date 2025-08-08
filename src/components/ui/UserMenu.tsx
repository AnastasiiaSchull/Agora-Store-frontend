"use client";

import Spinner from "@/components/ui/Spinner";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useLocale } from "next-intl";
import {
  getUserRole,
  RoleResponse,
  fetchUserProfile,
  UserInfo,
} from "@/services/user";
import { logout } from "@/services/auth";
import { useTranslations } from "next-intl";
import api from "@/utils/axios";
import {useRouter} from "next/navigation";

type Props = {
  user: RoleResponse | undefined;
};
export default function UserMenu({ user }: Props) {
  const [userInfo, setUserInfo] = useState<(RoleResponse & UserInfo) | null>(
    null
  );

  const [isLoading, setIsLoading] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const locale = useLocale();
  const t = useTranslations("Navbar");
  const router = useRouter();
  useEffect(() => {
    if (!user) {
      setIsLoading(false);
      return;
    }
    //setUserInfo(user); 

    // запрашиваем имя
    api
      .get(`/api/account/get-user/${user.userId}`, {
        withCredentials: true,
      })
      .then((res) => {
        setUserInfo({ ...user, ...res.data }); // объединяем данные
      })
      .catch((err) => {
        console.error("Ошибка при получении профиля:", err);
      })
      .finally(() => {
        setIsLoading(false);
      });

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [user]);

  const profileLink = userInfo
    ? userInfo.role === "Seller" || userInfo.role === "Admin"
      ? `/${locale}/seller-profile`
      : `/${locale}/account`
    : `/${locale}/login`;

  const deleteAuthCookies = () => {
    const authCookies = ['jwt', 'id', 'role', 'userId'];
    
    authCookies.forEach(cookieName => {
      document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; SameSite=None; Secure`;
    });
  };

  const handleLogout = async () => {
    // await api.post("/api/account/logout", null, {
    //   withCredentials: true,
    // });

    localStorage.removeItem("userId");
    deleteAuthCookies();
    router.push(`/${locale}`)
    // window.location.reload();

  };

  return (
    <div className="user-menu relative" ref={menuRef}>
      <div
        className="cursor-pointer"
        onClick={() => setDropdownOpen(!dropdownOpen)}
      >
        {isLoading ? (
          <Spinner size="small" />
        ) : userInfo ? (
          <span>
            {t("hello")},{userInfo.name}
          </span>
        ) : (
          <img src="/icons/user.svg" alt="User" width={20} height={20} />
        )}
      </div>

      {dropdownOpen && (
        <div className="dropdown">
          {!userInfo ? (
            <>
              <Link href={`/${locale}/login`} className="dropdown-item">
                {t("login")}
              </Link>
              <Link
                href={`/${locale}/register-transition`}
                className="dropdown-item"
              >
                {t("register")}
              </Link>
            </>
          ) : (
            <>
              {userInfo.role === "Admin" && (
                <Link
                  href={`/${locale}/admin-profile`}
                  className="dropdown-item"
                >
                  {t("adminPanel")}
                </Link>
              )}
              {userInfo && userInfo.role !== "Admin" && (
                <Link href={profileLink} className="dropdown-item">
                  {t("profile")}
                </Link>
              )}
              {userInfo.role === "Customer" && (
                <Link
                  href={`/${locale}/register-business`}
                  className="dropdown-item"
                >
                  {t("becomeSeller")}
                </Link>
              )}
              <button onClick={handleLogout} className="dropdown-item">
                {t("logout")}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
