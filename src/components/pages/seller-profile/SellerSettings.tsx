"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import "@/styles/seller-settings.css";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import api from "@/utils/axios";
import SellerProfile from "@/components/pages/seller-profile/SellerProfile";

export default function SellerSettingsPage() {
    const searchParams = useSearchParams();
    const sellerId = searchParams.get("sellerId");
    const t = useTranslations("AdminBusiness");

    const [user, setUser] = useState<any>(null);
    const [countries, setCountries] = useState<{ id: number; name: string }[]>([]);

    const [isEditingEmail, setIsEditingEmail] = useState(false);
    const [isEditingPhone, setIsEditingPhone] = useState(false);
    const [isEditingAddress, setIsEditingAddress] = useState(false);

    if (!sellerId) {
        return <div>No sellerId</div>;
    }

    useEffect(() => {
        const loadCountries = async () => {
            const res = await api.get("/api/countries");
            setCountries(res.data);
        };

        const loadSeller = async () => {
            const [accountRes, addressRes] = await Promise.all([
                api.get(`/api/account/seller-info/${sellerId}`),
                api.get(`/api/addresses/seller-address/${sellerId}`)
            ]);

            if (accountRes.status !== 200 || addressRes.status !== 200) return;

            setUser({
                id: accountRes.data.id,
                email: accountRes.data.email,
                phone: accountRes.data.phone,
                address: {
                    id: addressRes.data.id,
                    country: addressRes.data.country ?? "",
                    city: addressRes.data.city ?? "",
                    street: addressRes.data.street ?? "",
                    building: addressRes.data.building ?? "",
                    postalcode: addressRes.data.postalСode ?? "",
                    appartement: addressRes.data.appartement ?? "",
                    countryId: addressRes.data.countryId ?? 1
                },
                language: "English"
            });
        };

        loadCountries();
        loadSeller();
    }, [sellerId]);

    const handleSaveEmail = async () => {
        await api.put("/api/account/update-seller-email", {
            userId: sellerId,
            newEmail: user.email
        });
        setIsEditingEmail(false);
    };

    const handleSavePhone = async () => {
        await api.put("/api/account/update-seller-phone", {
            userId: sellerId,
            newPhoneNumber: user.phone
        });
        setIsEditingPhone(false);
    };

    const handleSaveAddress = async () => {
        await api.put(`/api/account/update-seller-address/${sellerId}`, {
            addressId: user.address.id,
            building: user.address.building,
            appartement: user.address.appartement,
            street: user.address.street,
            city: user.address.city,
            postalCode: user.address.postalcode,
            countryId: user.address.countryId
        });
        setIsEditingAddress(false);
    };

    return (
        <div className="page-container">
            <div className="left-section">
                <SellerProfile sellerId={sellerId} />
            </div>

            <div className="content">
                <h1 className="title">{t("settings2")}</h1>

                {user ? (
                    <div className="settings-grid">
                        <div className="settings-card">
                            <div className="settings-card-header">
                                <h3>{t("email")}</h3>
                                <button
                                    className="edit-button"
                                    onClick={isEditingEmail ? handleSaveEmail : () => setIsEditingEmail(true)}
                                >
                                    {isEditingEmail ? t("save") : t("Edit")}
                                </button>
                            </div>
                            {isEditingEmail ? (
                                <input
                                    type="email"
                                    value={user.email}
                                    onChange={(e) => setUser({ ...user, email: e.target.value })}
                                />
                            ) : (
                                <p>{user.email}</p>
                            )}
                        </div>

                        <div className="settings-card">
                            <div className="settings-card-header">
                                <h3>{t("phone")}</h3>
                                <button
                                    className="edit-button"
                                    onClick={isEditingPhone ? handleSavePhone : () => setIsEditingPhone(true)}
                                >
                                    {isEditingPhone ? t("save") : t("Edit")}
                                </button>
                            </div>
                            {isEditingPhone ? (
                                <input
                                    type="text"
                                    value={user.phone}
                                    onChange={(e) => setUser({ ...user, phone: e.target.value })}
                                />
                            ) : (
                                <p>{user.phone}</p>
                            )}
                        </div>

                        <div className="settings-card">
                            <div className="settings-card-header">
                                <h3>{t("address")}</h3>
                                <button
                                    className="edit-button"
                                    onClick={isEditingAddress ? handleSaveAddress : () => setIsEditingAddress(true)}
                                >
                                    {isEditingAddress ? t("save") : t("Edit")}
                                </button>
                            </div>
                            <div className="settings-card-body">
                                {isEditingAddress ? (
                                    <>
                                        <p>
                                            <strong>{t("country")}:</strong>{" "}
                                            <select
                                                value={user.address.countryId}
                                                onChange={(e) => {
                                                    const selectedId = parseInt(e.target.value);
                                                    const selectedCountry =
                                                        countries.find((c) => c.id === selectedId)?.name ?? "";
                                                    setUser({
                                                        ...user,
                                                        address: {
                                                            ...user.address,
                                                            countryId: selectedId,
                                                            country: selectedCountry
                                                        }
                                                    });
                                                }}
                                            >
                                                {countries.map((country) => (
                                                    <option key={country.id} value={country.id}>
                                                        {country.name}
                                                    </option>
                                                ))}
                                            </select>
                                        </p>
                                        <p>
                                            <strong>{t("city")}:</strong>{" "}
                                            <input
                                                value={user.address.city}
                                                onChange={(e) =>
                                                    setUser({ ...user, address: { ...user.address, city: e.target.value } })
                                                }
                                            />
                                        </p>
                                        <p>
                                            <strong>{t("streetAddress")}:</strong>{" "}
                                            <input
                                                value={user.address.street}
                                                onChange={(e) =>
                                                    setUser({ ...user, address: { ...user.address, street: e.target.value } })
                                                }
                                            />
                                        </p>
                                        <p>
                                            <strong>{t("building")}:</strong>{" "}
                                            <input
                                                value={user.address.building}
                                                onChange={(e) =>
                                                    setUser({
                                                        ...user,
                                                        address: { ...user.address, building: e.target.value }
                                                    })
                                                }
                                            />
                                        </p>
                                        <p>
                                            <strong>{t("appartement")}:</strong>{" "}
                                            <input
                                                value={user.address.appartement}
                                                onChange={(e) =>
                                                    setUser({
                                                        ...user,
                                                        address: { ...user.address, appartement: e.target.value }
                                                    })
                                                }
                                            />
                                        </p>
                                        <p>
                                            <strong>{t("postalCode")}:</strong>{" "}
                                            <input
                                                value={user.address.postalcode}
                                                onChange={(e) =>
                                                    setUser({
                                                        ...user,
                                                        address: { ...user.address, postalcode: e.target.value }
                                                    })
                                                }
                                            />
                                        </p>
                                    </>
                                ) : (
                                    <>
                                        <p>
                                            <strong>{t("country")}:</strong> {user.address.country}
                                        </p>
                                        <p>
                                            <strong>{t("city")}:</strong> {user.address.city}
                                        </p>
                                        <p>
                                            <strong>{t("streetAddress")}:</strong> {user.address.street}
                                        </p>
                                        <p>
                                            <strong>{t("building")}:</strong> {user.address.building}
                                        </p>
                                        <p>
                                            <strong>{t("appartement")}:</strong> {user.address.appartement}
                                        </p>
                                        <p>
                                            <strong>{t("postalCode")}:</strong> {user.address.postalcode}
                                        </p>
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="settings-card">
                            <div className="settings-card-header">
                                <h3>{t("language")}</h3>
                            </div>
                            <LanguageSwitcher />
                        </div>
                    </div>
                ) : (
                    <p>{t("loading")}</p>
                )}
            </div>
        </div>
    );
}
