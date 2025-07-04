"use client";

import React from "react";
import { usePathname, useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { useTranslations } from "next-intl";

type CategoryCardProps = {
    id: number;
    name: string;
    onDelete: (id: number) => void;
};

export default function CategoryCard({ id, name, onDelete }: CategoryCardProps) {
    const pathname = usePathname();
    const currentLocale = pathname.split("/")[1];
    const router = useRouter();
    const t = useTranslations("AdminPanel");

    const handleEdit = () => {
        router.push(`/${currentLocale}/admin-profile/categories/update/${id}`);
    };

    const handleDelete = async () => {
        const result = await Swal.fire({
            title: t("deleteCategoryTitle", { name }),
            text: t("deleteCategoryWarning"),
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: t("deleteConfirm"),
            cancelButtonText: t("cancel"),
        });

        if (result.isConfirmed) {
            try {
                const res = await fetch(`http://localhost:5193/api/categories/${id}`, {
                    method: "DELETE",
                });

                if (!res.ok) {
                    const errorText = await res.text();
                    throw new Error(errorText || t("deleteFailed"));
                }

                await Swal.fire(t("deletedTitle"), t("deletedMessage"), "success");
                router.refresh();
                onDelete(id);
            } catch (error) {
                await Swal.fire(t("errorTitle"), (error as Error).message, "error");
            }
        }
    };

    return (
        <div className="category-card">
            <span className="category-name">{name}</span>
            <div className="category-actions">
                <button className="edit-btn" onClick={handleEdit}>{t("editButton")}</button>
                <button className="delete-btn" onClick={handleDelete}>{t("deleteButton")}</button>
            </div>
        </div>
    );
}
