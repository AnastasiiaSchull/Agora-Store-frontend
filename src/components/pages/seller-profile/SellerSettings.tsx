"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { fetchStores, Store } from "@/services/fetch-stores";
import Image from "next/image";
import { Roboto_Condensed } from "next/font/google";
import "@/styles/seller-settings.css";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";

const robotoCondensed = Roboto_Condensed({ subsets: ["latin"], weight: ["400", "600"] });

export default function SellerSettingsPage() {
    const searchParams = useSearchParams();
    const sellerId = searchParams.get("sellerId");
    const t = useTranslations("AdminBusiness");
    const [stores, setStores] = useState<Store[]>([]);
    const [user, setUser] = useState<any>(null);
    const [isEditingEmail, setIsEditingEmail] = useState(false);
    const [isEditingPhone, setIsEditingPhone] = useState(false);
    const [isEditingAddress, setIsEditingAddress] = useState(false);
    const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
    const pathname = usePathname();
    const router = useRouter();
    const currentLocale = pathname.split("/")[1];
    const [countries, setCountries] = useState<{ id: number; name: string }[]>([]);

    const handleNavigation = (url: string) => {
        router.push(url);
    };

    useEffect(() => {
        const loadStores = async () => {
            if (!sellerId) return;
            const data = await fetchStores(sellerId);
            setStores(data);
        };

        const loadCountries = async () => {
            const res = await fetch("http://localhost:5193/api/countries");
            const data = await res.json();
            setCountries(data);
        };

        const loadSeller = async () => {
            if (!sellerId) return;

            const [accountRes, addressRes] = await Promise.all([
                fetch(`http://localhost:5193/api/account/seller-info/${sellerId}`),
                fetch(`http://localhost:5193/api/addresses/seller-address/${sellerId}`)
            ]);

            if (!accountRes.ok || !addressRes.ok) return;

            const accountData = await accountRes.json();
            const addressData = await addressRes.json();

            setUser({
                id: accountData.id,
                email: accountData.email,
                phone: accountData.phone,
                address: {
                    id: addressData.id,
                    country: addressData.country ?? "",
                    city: addressData.city ?? "",
                    street: addressData.street ?? "",
                    building: addressData.building ?? "",
                    postalcode: addressData.postalСode ?? "",
                    appartement: addressData.appartement ?? "",
                    countryId: addressData.countryId ?? 1
                },
                language: "English"
            });
        };

        loadStores();
        loadCountries();
        loadSeller();
    }, [sellerId]);

    const handleSaveEmail = async () => {
        await fetch("http://localhost:5193/api/account/update-seller-email", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userId: sellerId, newEmail: user.email })
        });
        setIsEditingEmail(false);
    };

    const handleSavePhone = async () => {
        await fetch("http://localhost:5193/api/account/update-seller-phone", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userId: sellerId, newPhoneNumber: user.phone })
        });
        setIsEditingPhone(false);
    };

    const handleSaveAddress = async () => {
        await fetch(`http://localhost:5193/api/account/update-seller-address/${sellerId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                addressId: user.address.id,
                building: user.address.building,
                appartement: user.address.appartement,
                street: user.address.street,
                city: user.address.city,
                postalCode: user.address.postalcode,
                countryId: user.address.countryId
            })
        });
        setIsEditingAddress(false);
    };

    const menuItems = [
        { name: t("dashboard"), id: "dashboard", href: `/${currentLocale}/seller-profile` },
        {
            name: t("mystores"),
            id: "mystores",
            subItems: [
                ...stores.map((store) => ({
                    name: store.name,
                    id: store.id,
                    href: `/${currentLocale}/seller-profile/stores/${store.id}`
                })),
                {
                    name: "+" + t("addStore"),
                    id: "addstore",
                    href: `/${currentLocale}/seller-profile/add-store?sellerId=${sellerId}`
                }
            ]
        },
        { name: t("review"), id: "review", href: `/${currentLocale}/seller-profile/reviews` },
        { name: t("settings"), id: "settings", href: `/${currentLocale}/seller-profile/seller-settings?sellerId=${sellerId}` }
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
                <h1>{t("settings2")}</h1>

                {user ? (
                    <div className="settings-grid">
                        <div className="settings-card">
                            <div className="settings-card-header">
                                <h3>{t("email")}</h3>
                                <button className="edit-button" onClick={isEditingEmail ? handleSaveEmail : () => setIsEditingEmail(true)}>
                                    {isEditingEmail ? t("save") : t("Edit")}
                                </button>
                            </div>
                            {isEditingEmail ? (
                                <input
                                    type="email"
                                    value={user.email}
                                    onChange={(e) => setUser({ ...user, email: e.target.value })}
                                />
                            ) : (
                                <p>{user.email}</p>
                            )}
                        </div>

                        <div className="settings-card">
                            <div className="settings-card-header">
                                <h3>{t("phone")}</h3>
                                <button className="edit-button" onClick={isEditingPhone ? handleSavePhone : () => setIsEditingPhone(true)}>
                                    {isEditingPhone ? t("save") : t("Edit")}
                                </button>
                            </div>
                            {isEditingPhone ? (
                                <input
                                    type="text"
                                    value={user.phone}
                                    onChange={(e) => setUser({ ...user, phone: e.target.value })}
                                />
                            ) : (
                                <p>{user.phone}</p>
                            )}
                        </div>

                        <div className="settings-card">
                            <div className="settings-card-header">
                                <h3>{t("address")}</h3>
                                <button className="edit-button" onClick={isEditingAddress ? handleSaveAddress : () => setIsEditingAddress(true)}>
                                    {isEditingAddress ? t("save") : t("Edit")}
                                </button>
                            </div>
                            <div className="settings-card-body">
                                {isEditingAddress ? (
                                    <>
                                        <p>
                                            <strong>{t("country")}:</strong>{" "}
                                            <select
                                                value={user.address.countryId}
                                                onChange={(e) => {
                                                    const selectedId = parseInt(e.target.value);
                                                    const selectedCountry = countries.find(c => c.id === selectedId)?.name ?? "";
                                                    setUser({
                                                        ...user,
                                                        address: {
                                                            ...user.address,
                                                            countryId: selectedId,
                                                            country: selectedCountry
                                                        }
                                                    });
                                                }}
                                            >
                                                {countries.map((country) => (
                                                    <option key={country.id} value={country.id}>
                                                        {country.name}
                                                    </option>
                                                ))}
                                            </select>
                                        </p>
                                        <p><strong>{t("city")}:</strong> <input value={user.address.city} onChange={(e) => setUser({ ...user, address: { ...user.address, city: e.target.value } })} /></p>
                                        <p><strong>{t("streetAddress")}:</strong> <input value={user.address.street} onChange={(e) => setUser({ ...user, address: { ...user.address, street: e.target.value } })} /></p>
                                        <p><strong>{t("building")}:</strong> <input value={user.address.building} onChange={(e) => setUser({ ...user, address: { ...user.address, building: e.target.value } })} /></p>
                                        <p><strong>{t("appartement")}:</strong> <input value={user.address.appartement} onChange={(e) => setUser({ ...user, address: { ...user.address, appartement: e.target.value } })} /></p>
                                        <p><strong>{t("postalCode")}:</strong> <input value={user.address.postalcode} onChange={(e) => setUser({ ...user, address: { ...user.address, postalcode: e.target.value } })} /></p>
                                    </>
                                ) : (
                                    <>
                                        <p><strong>{t("country")}:</strong> {user.address.country}</p>
                                        <p><strong>{t("city")}:</strong> {user.address.city}</p>
                                        <p><strong>{t("streetAddress")}:</strong> {user.address.street}</p>
                                        <p><strong>{t("building")}:</strong> {user.address.building}</p>
                                        <p><strong>{t("appartement")}:</strong> {user.address.appartement}</p>
                                        <p><strong>{t("postalCode")}:</strong> {user.address.postalcode}</p>
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="settings-card">
                            <div className="settings-card-header">
                                <h3>{t("language")}</h3>
                            </div>
                            <LanguageSwitcher />
                        </div>
                    </div>
                ) : (
                    <p>{t("loading")}</p>
                )}
            </div>
        </div>
    );
}
