"use client";

import {Roboto_Condensed} from "next/font/google";
import React, {useEffect, useState} from "react";
import {useTranslations} from "next-intl";
import "@/styles/menu-profile.css";
import Link from "next/link";
import {usePathname, useRouter} from "next/navigation";
import {fetchStores, Store} from '@/services/fetch-stores';
import Image from "next/image";
import api from "@/utils/axios";

const robotoCondensed = Roboto_Condensed({subsets: ["latin"], weight: ["400", "600"]});

type SellerProfileProps = {
    sellerId: string;
};

function SellerProfile({sellerId}: SellerProfileProps) {
    const locale = useTranslations("AdminBusiness");
    const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
    const [stores, setStores] = useState<Store[]>([]);
    const pathname = usePathname();
    const currentLocale = pathname.split("/")[1];
    const router = useRouter();
    const handleNavigation = (url: string) => {
        router.push(url);
        //window.location.href = url; // Принудительно перезагружаем страницу, чтобы меню растягивалось по размеру страницы
    };


    useEffect(() => {
        const loadStores = async () => {
            if (!sellerId) return;
            const res = await api.get(`/api/stores/${sellerId}/stores`);

            setStores(res.data);
        };

        loadStores();
    }, [sellerId]);
    const menuItems = [
        {name: locale("dashboard"), id: "dashboard", href: `/${currentLocale}/seller-profile`},
        {
            name: locale("mystores"),
            id: "mystores",
            subItems: [
                ...stores.map((store) => ({
                    name: store.name,
                    id: store.id,
                    href: `/${currentLocale}/seller-profile/stores/${store.id}`
                })),
                {
                    name: "+" + locale("addStore"),
                    id: "addstore",
                    href: `/${currentLocale}/seller-profile/add-store?sellerId=${sellerId}`
                },
            ],
        },
        {name: locale("review"), id: "review", href: `/${currentLocale}/seller-profile/reviews`},
        {
            name: locale("settings"),
            id: "settings",
            href: `/${currentLocale}/seller-profile/seller-settings?sellerId=${sellerId}`
        },
    ];

    // Функция для определения, активен ли пункт меню
    const isActive = (href: string) => {
        const hrefPath = href.split('?')[0];
        
        return pathname === hrefPath;
    };

    const isSubMenuActive = (subItems?: { href: string }[]) => {
        return subItems?.some(subItem => isActive(subItem.href));
    };


    return (
        <div className="sidebar">
            {/*<div className={`${robotoCondensed.className} logo`}>LOGO</div>*/}
            <Link href="/" className="logo">
                <Image src="/icons/agora_white.svg" alt="Agora Logo" width={120} height={30}/>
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
                                    setOpenSubMenu(isCurrentSubMenuOpen ? null : item.id); // Оставляем подменю открытым, если один из его элементов активен
                                } else {
                                    handleNavigation(item.href ?? "#");
                                }
                            }}
                        >
                            {item.name}
                            {item.subItems &&
                                <span className={`arrow ${isCurrentSubMenuOpen ? "up" : "down"}`}>▼</span>}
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
    );
}


export default SellerProfile;
