"use client";

import { useEffect, useState } from "react";
import { SecurityCard } from "@/components/ui/SecurityCard";
import "@/styles/security.css";

interface UserData {
    name: string;
    email: string;
}

export default function Security() {
    const [userData, setUserData] = useState<UserData | null>(null);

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

    if (!userData) return <p>Loading...</p>;

    return (
        <div className="security-grid">
            <h1 className="security-title">LOGIN & SECURITY</h1>
            <SecurityCard
                title="Name"
                description={userData.name}
                href="/name"
            />
            <SecurityCard
                title="Email"
                description={userData.email}
                href="/email"
            />
            <SecurityCard
                title="Password"
                description="*******"
                href="/password"
            />
        </div>
    );
}
