"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";

interface SecurityCardProps {
    title: string;
    description: string;
    href: string;
}

export function SecurityCard({ title, description, href }: SecurityCardProps) {
    const router = useRouter();
    const locale = useTranslations("SecurityPage");

    const handleEditClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        router.push(href);
    };

    return (
        <div className="security-card">
            <div className="security-card-content">
                <h3>{title}</h3>
                <p>{description}</p>
            </div>
            <button className="edit-button" onClick={handleEditClick}>{locale("edit")}</button>
        </div>
    );
}
