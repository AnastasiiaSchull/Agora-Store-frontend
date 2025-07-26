"use client";

import { useTranslations } from "next-intl";
import "@/styles/admin-profile.css";
import React, { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import SubmitButton from "@/components/ui/SubmitButton";
import AdminProfile from "@/components/pages/admin-profile/AdminProfile";

export default function AddCategory() {
    const t = useTranslations("AdminPanel");
    const pathname = usePathname();
    const currentLocale = pathname.split("/")[1];
    const router = useRouter();

    const [name, setName] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleCreate = async () => {
        setIsLoading(true);
        try {
            const res = await fetch(`http://localhost:5193/api/categories`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name }),
            });

            if (!res.ok) throw new Error("Failed to create category");

            router.push(`/${currentLocale}/admin-profile/categories`);
        } catch (error) {
            console.error("Failed to create:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="page-container">
            <div className="sidebar">
                <AdminProfile />
            </div>

            <div className="edit-content">
                <h1 className="admin-page-title">{t("addCategory")}</h1>

                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        handleCreate();
                    }}
                >
                    <input
                        type="text"
                        className="edit-input"
                        value={name}
                        placeholder={t("categoryName")}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <div style={{ marginTop: "50px" }}>
                        <SubmitButton isLoading={isLoading} color="white" className="admin-submit-btn" />
                    </div>
                </form>
            </div>
        </div>
    );
}
