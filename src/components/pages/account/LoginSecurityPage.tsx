"use client";

import { useEffect, useState } from "react";
import { SecurityCard } from "@/components/ui/SecurityCard";
import "@/styles/security.css";
import { useTranslations } from "next-intl";
import api from "@/utils/axios";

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
                const response = await api.post(`/api/account/getById/${userId}`, { userId } ,{
                    withCredentials: true,
                    headers: {
                        'Content-Type': 'application/json'
                    }
                });

                if (response.status !== 200) throw new Error("Failed to fetch user data");

                const data = await response.data;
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

        await api.put("/api/account/update-name-surname",{ userId, newName: name, newSurname: surname }, {
            headers: { "Content-Type": "application/json" }
        });

        setUserData(prev => prev ? { ...prev, name, surname } : null);
    };

    const handleSaveEmail = async (newEmail: string) => {
        const userId = Number(localStorage.getItem("userId"));

        await api.put("/api/account/update-seller-email", { userId, newEmail }, {
            headers: { "Content-Type": "application/json" }
        });

        setUserData(prev => prev ? { ...prev, email: newEmail } : null);
    };

    const handleSavePassword = async (newPassword: string) => {
        const userId = Number(localStorage.getItem("userId"));

        await api.put("/api/account/update-password",{ userId, newPassword }, {
            headers: { "Content-Type": "application/json" }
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
