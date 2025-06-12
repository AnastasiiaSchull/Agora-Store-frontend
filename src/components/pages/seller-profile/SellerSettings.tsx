"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { fetchStores, Store } from "@/services/fetch-stores";
import Image from "next/image";
import { Roboto_Condensed } from "next/font/google";
import "@/styles/seller-settings.css";
import { useSearchParams } from "next/navigation";

const robotoCondensed = Roboto_Condensed({ subsets: ["latin"], weight: ["400", "600"] });

export default function SellerSettingsPage() {
    const searchParams = useSearchParams();
    const sellerId = searchParams.get("sellerId");
    const t = useTranslations("AdminBusiness");
    const [stores, setStores] = useState<Store[]>([]);
    const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
    const pathname = usePathname();
    const router = useRouter();
    const currentLocale = pathname.split("/")[1];

    const handleNavigation = (url: string) => {
        router.push(url);
    };

    useEffect(() => {
        const loadStores = async () => {
            if (!sellerId) return;
            const data = await fetchStores(sellerId);
            setStores(data);
        };
        loadStores();
    }, [sellerId]);

    const menuItems = [
        { name: t("dashboard"), id: "dashboard", href: `/${currentLocale}/seller-profile` },
        {
            name: t("mystores"),
            id: "mystores",
            subItems: [
                ...stores.map((store) => ({
                    name: store.name,
                    id: store.id,
                    href: `/${currentLocale}/seller-profile/stores/${store.id}`,
                })),
                {
                    name: "+" + t("addStore"),
                    id: "addstore",
                    href: `/${currentLocale}/seller-profile/add-store?sellerId=${sellerId}`,
                },
            ],
        },
        { name: t("review"), id: "review", href: `/${currentLocale}/seller-profile/reviews` },
        { name: t("settings"), id: "settings", href: `/${currentLocale}/seller-profile/seller-settings?sellerId=${sellerId}` },
    ];

    const isActive = (href: string) => pathname === href;
    const isSubMenuActive = (subItems?: { href: string }[]) =>
        subItems?.some((subItem) => isActive(subItem.href));

    const user = {
        email: "Yourname@gmail.com",
        phone: "+0000000000",
        address: {
            country: "United Kingdom",
            city: "London",
            street: "Baker Street",
            building: "221B",
        },
        language: "English",
    };

    return (
        <div className="page-container">
            <div className="sidebar">
                <Link href="/" className="logo">
                    <Image src="/icons/agora.svg" alt="Agora Logo" width={120} height={30} />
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
                                        setOpenSubMenu(isCurrentSubMenuOpen ? null : item.id);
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

            <div className="content">
                <h1>SETTINGS</h1>

                <div className="settings-grid">
                    <div className="settings-card">
                        <div className="settings-card-header">
                            <h3>Email</h3>
                            <button className="edit-button">Edit</button>
                        </div>
                        <p>{user.email}</p>
                    </div>

                    <div className="settings-card">
                        <div className="settings-card-header">
                            <h3>Phone number</h3>
                            <button className="edit-button">Edit</button>
                        </div>
                        <p>{user.phone}</p>
                    </div>

                    <div className="settings-card">
                        <div className="settings-card-header">
                            <h3>Address</h3>
                            <button className="edit-button" style={{ marginTop: "75px" }}>Edit</button>
                        </div>
                        <div className="settings-card-body">
                            <p><strong>Country:</strong> {user.address.country}</p>
                            <p><strong>City:</strong> {user.address.city}</p>
                            <p><strong>Street Address:</strong> {user.address.street}</p>
                            <p><strong>Building:</strong> {user.address.building}</p>
                        </div>
                    </div>

                    <div className="settings-card">
                        <div className="settings-card-header">
                            <h3>Language</h3>
                            <button className="edit-button">Edit</button>
                        </div>
                        <p>{user.language}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
