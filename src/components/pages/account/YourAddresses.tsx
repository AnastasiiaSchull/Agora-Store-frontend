"use client";

import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Plus } from "lucide-react";
import { fetchUserProfile, UserInfo } from "@/services/user";
import "@/styles/your-addresses.css";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Address {
    id: number;
    street: string;
    city: string;
    postalCode: string;
    country: string;
    isDefault: boolean;
}

export default function YourAddresses() {
    const t = useTranslations("YourAddresses");
    const router = useRouter();
    const [addresses, setAddresses] = useState<Address[]>([]);
    const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const storedUserId = localStorage.getItem("userId");
                if (!storedUserId) {
                    console.warn("User ID not found in localStorage");
                    return;
                }

                const userId = parseInt(storedUserId, 10);

                const [addressesRes, profile] = await Promise.all([
                    fetch(`http://localhost:5193/api/addresses/user/${userId}`, {
                        credentials: "include",
                    }).then((res) => {
                        if (!res.ok) throw new Error(`Ошибка запроса: ${res.status}`);
                        return res.json();
                    }),

                    fetchUserProfile(userId.toString()),
                ]);


                setAddresses(addressesRes);
                setUserInfo(profile);
            } catch (error) {
                console.error("Ошибка:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const handleEditClick = (id: number) => {
        router.push(`/en/account/addresses/update/${id}`);
    };

    const handleDeleteClick = async (id: number) => {
        const confirmDelete = window.confirm(t("deleteConfirmation"));
        if (!confirmDelete) return;

        try {
            const res = await fetch(`http://localhost:5193/api/addresses/${id}`, {
                method: "DELETE",
                credentials: "include",
            });

            if (res.ok) {
                alert(t("deleteSuccess"));
                setAddresses(prev => prev.filter(addr => addr.id !== id));
            } else {
                alert(t("deleteFail"));
            }
        } catch (error) {
            console.error("Error deleting address:", error);
            alert(t("deleteWrong"));
        }
    };

    return (
        <>
            <h1 className="account-title">{t("title")}</h1>

            <div className="addresses-grid">
                <Link href="/en/account/addresses/add" className="add-address">
                    <Plus size={48} strokeWidth={1.5} />
                    <h3>{t("addAddress")}</h3>
                </Link>

                {addresses.map((addr, index) => (
                    <div className="address-card" key={addr.id}>
                        {index === 0 && (
                            <div className="default-label">{t("default")}</div>
                        )}
                        <p><strong>{t("name")}:</strong> {userInfo?.name} {userInfo?.surname}</p>
                        <p><strong>{t("street")}:</strong> {addr.street}</p>
                        <p><strong>{t("city")}:</strong> {addr.city}</p>
                        <p><strong>{t("postal")}:</strong> {addr.postalCode}</p>
                        <p><strong>{t("country")}:</strong> {addr.country}</p>
                        <p><strong>{t("phone")}:</strong> {userInfo?.phoneNumber || "-"}</p>
                        <div className="address-actions">
                            <button className="edit-btn" onClick={() => handleEditClick(addr.id)}>{t("edit")}</button>
                            <button className="remove-btn" onClick={() => handleDeleteClick(addr.id)}>{t("remove")}</button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="address-related">
                <h3>{t("related")}</h3>
                <ul>
                    <li>
                        <a href="#">{t("oneClickSettings")}</a>
                    </li>
                    <li>
                        <a href="#">{t("changeOpenOrder")}</a>
                    </li>
                </ul>
            </div>
        </>
    );
}
