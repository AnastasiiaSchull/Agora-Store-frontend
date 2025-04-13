"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLocale } from "next-intl";
import "@/styles/main.css";
import { getUserRole, RoleResponse } from "@/services/user";

export default function UserMenu() {
  const [userInfo, setUserInfo] = useState<RoleResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const locale = useLocale();

  useEffect(() => {
    const fetchRole = async () => {
      const data = await getUserRole();
      setUserInfo(data);
      setIsLoading(false);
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
