import React from "react";
import "@/styles/admin-profile.css";
import { useTranslations } from "next-intl";

type Props = {
    name?: string;
    surname?: string;
};

export default function SellerCard({ name, surname }: Props) {
    const t = useTranslations("AdminPanel");

    return (
        <div className="seller-card">
            <h3>{name} {surname}</h3>
            <div className="category-actions">
                <button className="delete-btn">{t("block")}</button>
            </div>
        </div>
    );
}
