"use client";

import {useTranslations} from "next-intl";
import Link from "next/link";
import Image from "next/image";
import {X, Search, ChevronDown} from "lucide-react";
import {useRouter, usePathname} from "next/navigation";
import {useState} from "react";
import "@/styles/mobile-menu.css";
import {translateQuery} from "@/services/multilang-search";
import UserMenu from "./UserMenu";
import LanguageSwitcher from "./LanguageSwitcher";
import api from "@/utils/axios";
import {RoleResponse} from "@/services/user";

type MobileMenuProps = {
    onClose: () => void;
    role: string | null;
    user: RoleResponse | undefined;

};

export default function MobileMenu({onClose, role, user}: MobileMenuProps) {
    const t = useTranslations("Navbar");
    const router = useRouter();
    const pathname = usePathname();
    const currentLocale = pathname.split("/")[1];

    const [query, setQuery] = useState({display: "", actual: ""});
    const [isClicked, setIsClicked] = useState(false);

    const hideCartAndOrders = role === "Admin" || role === "Seller";

    const handleSearch = async () => {
        setIsClicked(true);
        setTimeout(() => setIsClicked(false), 150);

        let value = query.actual.trim();
        if (!value) return;

        if (currentLocale !== "en") {
            try {
                const res = await api.post("/api/translate", {
                    query: value,
                    locale: currentLocale,
                });
                value = res.data.translatedText;
            } catch (err) {
                console.error("Ошибка при переводе:", err);
            }
        }

        router.push(
            `/${currentLocale}/products/search?query=${encodeURIComponent(value)}`
        );
        onClose();
    };

    return (
        <div className="mobile-menu-overlay">
            <div className="mobile-menu-header">
                <Link href="/">
                    <Image src="/icons/agora.svg" alt="Logo" width={100} height={30}/>
                </Link>
                <div style={{display: "flex", alignItems: "center", gap: "20px"}}>
                    <UserMenu user={user}/>
                    <button className="close-btn" onClick={onClose}>
                        <X size={24}/>
                    </button>
                </div>
            </div>

            <div className="search-input-wrapper">
                <input
                    type="text"
                    style={{
                        display: "block",
                        width: "100%",
                        border: "none",
                        borderBottom: "1px solid #696969",
                        marginBottom: "10px",
                        marginLeft: "-5px",
                        marginRight: "15px",
                        background: "transparent",
                        outline: "none",
                    }}
                    value={query.display}
                    onChange={(e) =>
                        setQuery({display: e.target.value, actual: e.target.value})
                    }
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                />
                <button
                    onClick={handleSearch}
                    style={{
                        border: "1px solid #696969",
                        padding: "4px",
                        background: "transparent",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginRight: "-15px",
                    }}
                >
                    <Search size={23}/>
                </button>
            </div>

            <ul className="mobile-menu-list">
                <li>
                    <Link
                        href="/country"
                        style={{display: "flex", alignItems: "center", gap: "10px"}}
                    >
                        <Image
                            src="/icons/location.svg"
                            alt="Location"
                            width={20}
                            height={20}
                        />
                        {t("deliverTo")}
                    </Link>
                </li>
                <hr/>
                {!hideCartAndOrders && (
                    <>
                        <li>
                            <a
                                href={`/${currentLocale}/basket`}
                                style={{display: "flex", alignItems: "center", gap: "10px"}}
                            >
                                <Image
                                    src="/icons/cart.svg"
                                    alt="Cart"
                                    width={20}
                                    height={20}
                                />
                                {t("basket")}
                            </a>
                        </li>
                        <hr/>
                        <li>
                            <Link href="/returns">{t("returnsOrders")}</Link>
                        </li>
                        <hr/>
                    </>
                )}
                <li>
                    <button
                        className="see-all-btn"
                        style={{display: "flex", alignItems: "center", gap: "6px"}}
                    >
                        {t("seeAll")}
                        <ChevronDown size={16}/>
                    </button>
                </li>
            </ul>
            <div className="mobile-menu-footer">
                <LanguageSwitcher/>
            </div>
        </div>
    );
}
