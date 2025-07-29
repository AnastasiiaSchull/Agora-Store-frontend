"use client";

import React from "react";
import { useTranslations } from "next-intl";
import Swal from "sweetalert2";
import { useRouter, usePathname } from "next/navigation";
import { deleteDiscount } from "@/services/admin-profile"; 
import { Discount } from "@/types/admin-profile";
import api from "@/utils/axios";

interface DiscountsClientProps {
    discounts: Discount[];
}

export default function DiscountsClient({ discounts }: DiscountsClientProps) {
    const t = useTranslations("AdminPanel");
    const pathname = usePathname();
    const currentLocale = pathname.split("/")[1];
    const router = useRouter();

    const handleEdit = (id: number) => {
        router.push(`/${currentLocale}/admin-profile/discounts/update/${id}`);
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
                const response = await api.delete(`/api/discount/${id}`);
                let isSuccess = false;
                if (response.status !== 200) {
                    throw new Error("Failed to delete discount");
                }
                isSuccess = true;
                if (isSuccess) {
                    await Swal.fire(t("deletedTitle"), t("deletedText"), "success");
                    window.location.reload();
                } else {
                    Swal.fire(t("deleteErrorTitle"), t("deleteError"), "error");
                }
            } catch (error) {
                console.error(error);
                Swal.fire(t("deleteErrorTitle"), t("deleteError"), "error");
            }
        }
    };

    return (
        <>
            {discounts.map((discount) => (
                <div key={discount.id} className="discount-card">
                    <div className="discount-info">
                        <strong>{discount.name}</strong>
                        <p>{discount.percentage}%</p>
                    </div>
                    <div className="discount-actions">
                        <button className="edit-btn" onClick={() => handleEdit(discount.id)}>
                            {t("editButton")}
                        </button>
                        <button className="delete-btn" onClick={() => handleDelete(discount.id)}>
                            {t("deleteButton")}
                        </button>
                    </div>
                </div>
            ))}
        </>
    );
}
