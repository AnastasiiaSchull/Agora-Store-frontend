"use client";

import { useTranslations } from "next-intl";
import "@/styles/admin-profile.css";
import "@/styles/globals.css";
import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import SubmitButton from "@/components/ui/SubmitButton";
import AdminProfile from "@/components/pages/admin-profile/AdminProfile";
import api from "@/utils/axios";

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
                const res = await api.get(`/api/categories/${categoryId}`);
                if (res.status !== 200) throw new Error("Failed to load category");
                const data = await res.data;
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
            const res = await api.put(`/api/categories/${categoryId}`,{ id: Number(categoryId), name }, {
                headers: { "Content-Type": "application/json" }
            });

            if (res.status !== 200) throw new Error("Failed to update category");

            router.push(`/${currentLocale}/admin-profile/categories`);
        } catch (error) {
            console.error("Failed to update:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="page-container">
            <div className="sidebar2">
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
