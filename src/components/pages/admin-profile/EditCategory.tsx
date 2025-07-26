"use client";

import { useTranslations } from "next-intl";
import "@/styles/admin-profile.css";
import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import SubmitButton from "@/components/ui/SubmitButton";
import AdminProfile from "@/components/pages/admin-profile/AdminProfile";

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

            router.push(`/${currentLocale}/admin-profile/categories`);
        } catch (error) {
            console.error("Failed to update:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="page-container">
            <div className="sidebar">
                <AdminProfile/>
            </div>

            <div className="edit-content">
                <h1 className="admin-page-title">{t("editCategory")}</h1>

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
