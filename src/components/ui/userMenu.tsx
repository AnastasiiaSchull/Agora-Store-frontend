"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLocale } from "next-intl";

import "@/styles/main.css";

type RoleResponse = {
  role: string;
  userId: number;
};

export default function UserMenu() {
  const [userInfo, setUserInfo] = useState<RoleResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const locale = useLocale();

  useEffect(() => {
    const fetchRole = async () => {
      try {
        console.log("получение роли");
        const res = await fetch("http://localhost:5193/api/account/get-user-role", {
          method: "GET",
          credentials: "include",
        });

        if (res.ok) {
          const data: RoleResponse = await res.json();
          console.log("получены данные:", data);
          setUserInfo(data);
        } else {
          console.warn("ответ - :", res.status);
        }
      } catch (err) {
        console.error("ошибка при получении роли:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRole();
  }, []);

  if (isLoading) return <div>Load..</div>;

  const profileLink = userInfo
  ? (userInfo.role === "Seller" || userInfo.role === "Admin")
    ? `/${locale}/seller-profile` 
    : `/${locale}/profile/${userInfo.userId}` 
  : `/${locale}/login`;

  console.log("cсылка:", profileLink);

  return (
    <div className="user-menu">
      <Link href={profileLink} className="user-link">
        <Image src="/icons/user.svg" alt="User" width={20} height={20} />
        <span>{userInfo?.role || "Login"}</span>
      </Link>
    </div>
  );
}
