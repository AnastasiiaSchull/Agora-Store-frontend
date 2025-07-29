"use client";

import React from "react";
import { Subcategory } from "@/types/subcategory";
import Swal from "sweetalert2";
import { deleteSubcategory } from "@/services/subcategories";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import api from "@/utils/axios";

interface SubcategoriesClientProps {
    subcategories: Subcategory[];
}

export default function SubcategoriesClient({ subcategories }: SubcategoriesClientProps) {
    const t = useTranslations("AdminPanel");
    const pathname = usePathname();
    const currentLocale = pathname.split("/")[1];
    const router = useRouter();

    const handleEdit = (id: number) => {
        router.push(`/${currentLocale}/admin-profile/subcategories/update/${id}`);
    };

    const handleDelete = async (id: number) => {
        const confirmed = await Swal.fire({
            title: t("deleteConfirmTitle"),
            text: t("deleteConfirmText"),
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: t("deleteConfirmYes"),
            cancelButtonText: t("deleteConfirmCancel"),
        });

        if (confirmed.isConfirmed) {
            try {
                const response = await api.delete(`/api/subcategories/${id}`);
                let success = false;
                if(response.status === 200)
                    success = true;
                if (success) {
                    await Swal.fire(t("deletedTitle"), t("deletedText"), "success");
                    window.location.reload();
                } else {
                    Swal.fire(t("deleteErrorTitle"), t("deleteError"), "error");
                }
            } catch (error) {
                Swal.fire(t("deleteErrorTitle"), t("deleteError"), "error");
                console.error(error);
            }
        }
    };

    return (
        <>
            {subcategories.map((subcategory) => (
                <div key={subcategory.id} className="subcategory-card">
                    <div className="subcategory-info">
                        <strong>{subcategory.name}</strong>
                        <p>{subcategory.categoryDTO.name}</p>
                    </div>
                    <div className="subcategory-actions">
                        <button className="edit-btn" onClick={() => handleEdit(subcategory.id)}>
                            {t("editButton")}
                        </button>
                        <button className="delete-btn" onClick={() => handleDelete(subcategory.id)}>
                            {t("deleteButton")}
                        </button>
                    </div>
                </div>
            ))}
        </>
    );
}


