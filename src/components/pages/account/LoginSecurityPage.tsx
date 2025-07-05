"use client";

import { useEffect, useState } from "react";
import { SecurityCard } from "@/components/ui/SecurityCard";
import "@/styles/security.css";
import { useTranslations } from "next-intl";

interface UserData {
    name: string;
    surname: string;
    email: string;
}

export default function Security() {
    const [userData, setUserData] = useState<UserData | null>(null);
    const locale = useTranslations("SecurityPage");

    useEffect(() => {
        const fetchUserData = async () => {
            const userId = localStorage.getItem("userId");

            if (!userId) {
                console.error("User ID not found in localStorage");
                return;
            }

            try {
                const response = await fetch(`http://localhost:5193/api/account/getById/${userId}`, {
                    method: "POST",
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    credentials: "include",
                    body: JSON.stringify({ userId })
                });

                if (!response.ok) throw new Error("Failed to fetch user data");

                const data = await response.json();
                setUserData(data);
            } catch (error) {
                console.error("Error:", error);
            }
        };

        fetchUserData();
    }, []);

    const handleSaveNameSurname = async (newValue: string) => {
        const [name, ...rest] = newValue.trim().split(" ");
        const surname = rest.join(" ");
        const userId = Number(localStorage.getItem("userId"));

        await fetch("http://localhost:5193/api/account/update-name-surname", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userId, newName: name, newSurname: surname })
        });

        setUserData(prev => prev ? { ...prev, name, surname } : null);
    };

    const handleSaveEmail = async (newEmail: string) => {
        const userId = Number(localStorage.getItem("userId"));

        await fetch("http://localhost:5193/api/account/update-seller-email", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userId, newEmail })
        });

        setUserData(prev => prev ? { ...prev, email: newEmail } : null);
    };

    const handleSavePassword = async (newPassword: string) => {
        const userId = Number(localStorage.getItem("userId"));

        await fetch("http://localhost:5193/api/account/update-password", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userId, newPassword })
        });
    };

    if (!userData) return <p>{locale("loading")}</p>;

    return (
        <div className="security-grid">
            <h1 className="security-title">{locale("title")}</h1>
            <SecurityCard
                title={locale("name")}
                description={`${userData.name} ${userData.surname}`}
                fieldKey="nameSurname"
                onSave={handleSaveNameSurname}
            />
            <SecurityCard
                title={locale("email")}
                description={userData.email}
                fieldKey="email"
                onSave={handleSaveEmail}
            />
            <SecurityCard
                title={locale("password")}
                description="*******"
                fieldKey="password"
                onSave={handleSavePassword}
            />
        </div>
    );
}
