import React from "react";
import "@/styles/admin-profile.css";
import { useTranslations } from "next-intl";
import Swal from "sweetalert2";

type Props = {
    id: number;
    name?: string;
    surname?: string;
    isBlocked: boolean;
};

export default function SellerCard({ id, name, surname, isBlocked }: Props) {
    const t = useTranslations("AdminPanel");

    const handleToggleBlock = async () => {
        const action = isBlocked ? "unblock" : "block";
        const confirmMsg = isBlocked
            ? t("confirmUnblock") ?? "Are you sure you want to unblock this seller?"
            : t("confirmBlock") ?? "Are you sure you want to block this seller?";

        const confirmResult = await Swal.fire({
            title: isBlocked ? t("unblock") : t("block"),
            text: confirmMsg,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            cancelButtonText: t("cancel"),
            confirmButtonText: isBlocked ? t("unblock") : t("block"),
        });

        if (!confirmResult.isConfirmed) return;

        try {
            const res = await fetch(`http://localhost:5193/api/sellers/${action}/${id}`, {
                method: "PUT"
            });

            if (!res.ok) throw new Error(`Failed to ${action} seller`);

            await Swal.fire({
                icon: "success",
                title: isBlocked ? t("unblockSuccess") : t("blockSuccess"),
                showConfirmButton: false,
                timer: 1500
            });

            window.location.reload();
        } catch (err) {
            await Swal.fire({
                icon: "error",
                title: isBlocked ? t("unblockError") : t("blockError"),
                text: err instanceof Error ? err.message : String(err),
            });
            console.error(err);
        }
    };

    return (
        <div className="seller-card">
            <h3>{name} {surname}</h3>
            <div className="category-actions">
                <button className="delete-btn" onClick={handleToggleBlock}>
                    {isBlocked ? t("unblock") : t("block")}
                </button>
            </div>
        </div>
    );
}
