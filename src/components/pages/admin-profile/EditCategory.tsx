"use client";

import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import "@/styles/edit-category.css";
import React, { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Roboto_Condensed } from "next/font/google";
import SubmitButton from "@/components/ui/SubmitButton";

const robotoCondensed = Roboto_Condensed({ subsets: ["latin"], weight: ["400", "600"] });

type EditCategoryProps = {
    categoryId: string;
};

export default function EditCategory({ categoryId }: EditCategoryProps) {
    const t = useTranslations("AdminPanel");
    const pathname = usePathname();
    const currentLocale = pathname.split("/")[1];
    const router = useRouter();

    const [name, setName] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleNavigation = (url: string) => router.push(url);

    const menuItems = [
        { name: t("dashboard"), id: "dashboard", href: `/${currentLocale}/admin-profile` },
        { name: t("seller"), id: "seller", href: `/${currentLocale}/admin-profile/sellers` },
        { name: t("category"), id: "category", href: `/${currentLocale}/admin-profile/categories` },
        { name: t("subcategory"), id: "subcategory", href: `/${currentLocale}/admin-profile/subcategories` },
    ];

    const isActive = (href: string) => pathname === href;

    useEffect(() => {
        const fetchCategory = async () => {
            if (!categoryId) return;

            try {
                const res = await fetch(`http://localhost:5193/api/categories/${categoryId}`);
                if (!res.ok) throw new Error("Failed to load category");
                const data = await res.json();
                setName(data.name || "");
            } catch (error) {
                console.error("Failed to fetch category:", error);
            }
        };

        fetchCategory();
    }, [categoryId]);

    const handleUpdate = async () => {
        if (!categoryId) return;

        setIsLoading(true);
        try {
            const res = await fetch(`http://localhost:5193/api/categories/${categoryId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id: Number(categoryId), name }),
            });

            if (!res.ok) throw new Error("Failed to update category");

            router.push(`/${currentLocale}`);
        } catch (error) {
            console.error("Failed to update:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="page-container">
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

            <div className="content">
                <h1>{t("editCategory")}</h1>

                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        handleUpdate();
                    }}
                >
                    <input
                        type="text"
                        className="edit-input"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <div style={{ marginTop: "50px" }}>
                        <SubmitButton isLoading={isLoading} color="white" />
                    </div>
                </form>
            </div>
        </div>
    );
}
