"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useLocale } from "next-intl";
import { getUserRole, RoleResponse, fetchUserProfile, UserInfo } from "@/services/user";
import { logout } from "@/services/auth";

export default function UserMenu() {
  const [userInfo, setUserInfo] = useState<(RoleResponse & UserInfo) | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const locale = useLocale();

  useEffect(() => {
    const fetchUserData = async () => {
      const roleData = await getUserRole();
      if (!roleData) {
        setIsLoading(false);
        return;
      }

      const profileData = await fetchUserProfile(roleData.userId.toString());
      setUserInfo({ ...roleData, ...profileData });
      setIsLoading(false);
    };

    fetchUserData();

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (isLoading) return null;

  const profileLink = userInfo
    ? (userInfo.role === "Seller" || userInfo.role === "Admin")
      ? `/${locale}/seller-profile`
      : `/${locale}/profile/${userInfo.userId}`
    : `/${locale}/login`;

    const handleLogout = async () => {
      await logout();
      window.location.reload();
    };

  return (
    <div className="user-menu relative" ref={menuRef}>
      <div className="cursor-pointer" onClick={() => setDropdownOpen(!dropdownOpen)}>
        {userInfo ? (
          <span>Hello, {userInfo.name}</span>
        ) : (
          <img src="/icons/user.svg" alt="User" width={20} height={20} />
        )}
      </div>

      {dropdownOpen && (
        <div className="dropdown">
          {!userInfo ? (
            <>
              <Link href={`/${locale}/login`} className="dropdown-item">Login</Link>
              <Link href={`/${locale}/register-user`} className="dropdown-item">Register</Link>
              <Link href={`/${locale}/register-business`} className="dropdown-item">Sell on Agora</Link>
            </>
          ) : (
            <>
              <Link href={profileLink} className="dropdown-item">Profile</Link>
              {userInfo.role === "Customer" && (
                <Link href={`/${locale}/register-seller`} className="dropdown-item">Become a Seller</Link>
              )}
              <button onClick={handleLogout} className="dropdown-item">Logout</button>
            </>
          )}
        </div>
      )}
    </div>
  );
}