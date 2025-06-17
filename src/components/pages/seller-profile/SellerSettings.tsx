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
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";

const robotoCondensed = Roboto_Condensed({ subsets: ["latin"], weight: ["400", "600"] });

type Address = {
    country: string;
    city: string;
    street: string;
    building: string;
    postalcode: string;
    appartement: string;
};

type Seller = {
    email: string;
    phone: string;
    address: Address;
    language: string;
};

export default function SellerSettingsPage() {
    const searchParams = useSearchParams();
    const sellerId = searchParams.get("sellerId");
    const t = useTranslations("AdminBusiness");
    const [stores, setStores] = useState<Store[]>([]);
    const [user, setUser] = useState<Seller | null>(null);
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

        const loadSeller = async () => {
            if (!sellerId) return;

            try {
                const [accountRes, addressRes] = await Promise.all([
                    fetch(`http://localhost:5193/api/account/seller-info/${sellerId}`),
                    fetch(`http://localhost:5193/api/addresses/seller-address/${sellerId}`)
                ]);

                if (!accountRes.ok) throw new Error("Failed to fetch seller account info");
                if (!addressRes.ok) throw new Error("Failed to fetch seller address");

                const accountData = await accountRes.json();
                const addressData = await addressRes.json();

                setUser({
                    email: accountData.email,
                    phone: accountData.phone,
                    address: {
                        country: addressData.country?.toString() ?? "N/A",
                        city: addressData.city,
                        street: addressData.street,
                        building: addressData.building,
                        postalcode: addressData.postalСode,
                        appartement: addressData.appartement,
                    },
                    language: "English",
                });
            } catch (error) {
                console.error("Error loading seller data:", error);
            }
        };

        loadStores();
        loadSeller();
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

                {user ? (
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
                                <button className="edit-button" style={{ marginTop: "100px" }}>Edit</button>
                            </div>
                            <div className="settings-card-body">
                                <p><strong>Country:</strong> {user.address.country}</p>
                                <p><strong>City:</strong> {user.address.city}</p>
                                <p><strong>Street Address:</strong> {user.address.street}</p>
                                <p><strong>Building:</strong> {user.address.building}</p>
                                <p><strong>Appartement:</strong> {user.address.appartement}</p>
                                <p><strong>Postal Code:</strong> {user.address.postalcode}</p>
                            </div>
                        </div>

                        <div className="settings-card">
                            <div className="settings-card-header">
                                <h3>Language</h3>
                            </div>
                            <LanguageSwitcher />
                        </div>
                    </div>
                ) : (
                    <p>Loading...</p>
                )}
            </div>
        </div>
    );
}
