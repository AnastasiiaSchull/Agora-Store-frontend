"use client";

import { Roboto_Condensed } from "next/font/google";
import React, { useState } from "react";
import { useTranslations } from "next-intl";
/*import "@/styles/menu-profile.css";*/
import "@/styles/admin-profile.css";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";

const robotoCondensed = Roboto_Condensed({ subsets: ["latin"], weight: ["400", "600"] });

function AdminProfile() {
    const locale = useTranslations("AdminPanel");
    const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
    const pathname = usePathname();
    const currentLocale = pathname.split("/")[1];
    const router = useRouter();

    const handleNavigation = (url: string) => {
        router.push(url);
    };

    const menuItems = [
        { name: locale("dashboard"), id: "dashboard", href: `/${currentLocale}/admin-profile` },
        { name: locale("seller"), id: "seller", href: `/${currentLocale}/admin-profile/sellers` },
        { name: locale("category"), id: "category", href: `/${currentLocale}/admin-profile/categories` },
        { name: locale("subcategory"), id: "subcategory", href: `/${currentLocale}/admin-profile/subcategories` },
    ];

    const isActive = (href: string) => pathname === href;

    return (
        <div className="sidebar">
            <Link href="/" className="logo">
                <Image src="/icons/agora.svg" alt="Agora Logo" width={120} height={30} />
            </Link>
            {menuItems.map((item) => (
                <div key={item.id} className="menu-item-container">
                    <Link
                        href={item.href}
                        className={`${robotoCondensed.className} menu-item ${isActive(item.href) ? "active" : ""}`}
                        onClick={() => handleNavigation(item.href)}
                    >
                        {item.name}
                    </Link>
                </div>
            ))}
        </div>
    );
}

export default AdminProfile;
