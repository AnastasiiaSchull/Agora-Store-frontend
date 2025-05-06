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

                if (!response.ok) {
                    throw new Error("Failed to fetch user data");
                }

                const data = await response.json();
                setUserData(data);
            } catch (error) {
                console.error("Error:", error);
            }
        };

        fetchUserData();
    }, []);

    if (!userData) return <p>{locale("loading")}</p>;

    return (
        <div className="security-grid">
            <h1 className="security-title">{locale("title")}</h1>
            <SecurityCard
                title={locale("name")}
                description={`${userData.name} ${userData.surname}`}
                href="/name"
            />
            <SecurityCard
                title={locale("email")}
                description={userData.email}
                href="/email"
            />
            <SecurityCard
                title={locale("password")}
                description="*******"
                href="/password"
            />
        </div>
    );
}
