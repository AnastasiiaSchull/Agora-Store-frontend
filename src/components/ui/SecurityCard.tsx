"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

interface SecurityCardProps {
    title: string;
    description: string;
    fieldKey: "nameSurname" | "email" | "password";
    onSave: (newValue: string) => Promise<void>;
}

export function SecurityCard({ title, description, fieldKey, onSave }: SecurityCardProps) {
    const locale = useTranslations("SecurityPage");
    const [isEditing, setIsEditing] = useState(false);
    const [inputValue, setInputValue] = useState(description);

    const handleSave = async () => {
        await onSave(inputValue);
        setIsEditing(false);
    };

    return (
        <div className="security-card">
            <div className="security-card-content">
                <h3>{title}</h3>
                {isEditing ? (
                    <input
                        type={fieldKey === "password" ? "password" : "text"}
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                    />
                ) : (
                    <p>{description}</p>
                )}
            </div>
            <button className="edit-button" onClick={isEditing ? handleSave : () => setIsEditing(true)}>
                {isEditing ? locale("save") : locale("edit")}
            </button>
        </div>
    );
}
