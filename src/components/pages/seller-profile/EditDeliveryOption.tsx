"use client";

import React, { useState, useEffect } from "react";
import StoreProfile from "@/components/pages/seller-profile/StoreProfile";
import "@/styles/menu-profile.css";
import "@/styles/profile.css";
import "@/styles/add-delivery.css";
import SubmitButton from "@/components/ui/SubmitButton";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import Swal from "sweetalert2";

type Props = {
    storeId: number;
    deliveryOptionId: number;
};

const deliveryTypes = [
    { label: "Standard", value: "Standard" },
    { label: "Express", value: "Express" },
    { label: "Same Day", value: "SameDay" }
];

export default function EditDeliveryOption({ storeId, deliveryOptionId }: Props) {
    const [type, setType] = useState("Standard");
    const [price, setPrice] = useState("");
    const [estimatedDays, setEstimatedDays] = useState("");
    const router = useRouter();
    const t = useTranslations("DeliveryOptions");

    useEffect(() => {
        async function fetchDeliveryOption() {
            try {
                const res = await fetch(`http://localhost:5193/api/delivery-options/option/${deliveryOptionId}`);
                if (res.ok) {
                    const data = await res.json();
                    setType(data.type);
                    setPrice(data.price.toString());
                    setEstimatedDays(data.estimatedDays.toString());
                } else {
                    await Swal.fire({
                        icon: "error",
                        title: t("deliveryLoad"),
                        text: t("checkInputs") || "",
                    });
                }
            } catch (error) {
                console.error(error);
                await Swal.fire({
                    icon: "error",
                    title: t("deliveryLoadError"),
                    text: t("unexpectedError") || "",
                });
            }
        }
        fetchDeliveryOption();
    }, [deliveryOptionId]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const deliveryOption = {
            id: deliveryOptionId,
            type,
            price: parseFloat(price),
            estimatedDays: parseInt(estimatedDays),
            sellerId: storeId
        };

        try {
            const res = await fetch(`http://localhost:5193/api/delivery-options/update-delivery-option/${deliveryOptionId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(deliveryOption)
            });

            if (res.ok) {
                await Swal.fire({
                    icon: "success",
                    title: t("deliveryUpdated"),
                    showConfirmButton: false,
                    timer: 1500
                });
                router.push(`/en/seller-profile/stores/${storeId}/delivery-options`);
            } else {
                console.log(JSON.stringify(deliveryOption));
                console.log("storeId:", storeId);
                await Swal.fire({
                    icon: "error",
                    title: t("deliveryUpdateFail"),
                    text: t("checkInputs") || "",
                });
            }
        } catch (error) {
            console.error(error);
            await Swal.fire({
                icon: "error",
                title: t("deliveryError"),
                text: t("unexpectedError") || "",
            });
        }
    };

    return (
        <div className="main-div">
            <div className="left-section">
                <StoreProfile storeId={storeId} />
            </div>

            <div className="right-section">
                <div className="delivery-grid">
                    <form className="container" onSubmit={handleSubmit}>
                        <h2 className="delivery-title">{t("deliveryUpdateTitle")}</h2>
                        <select
                            style={{ marginTop: "15px" }}
                            value={type}
                            aria-placeholder="Delivery Type"
                            onChange={(e) => setType(e.target.value)}
                        >
                            {deliveryTypes.map((dt) => (
                                <option key={dt.value} value={dt.value}>
                                    {dt.label}
                                </option>
                            ))}
                        </select>
                        <input
                            style={{ marginTop: "15px" }}
                            type="number"
                            placeholder={t("deliveryPrice")}
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            step="0.01"
                            required
                        />
                        <input
                            style={{ marginTop: "15px" }}
                            type="number"
                            placeholder={t("deliveryEstimated")}
                            value={estimatedDays}
                            onChange={(e) => setEstimatedDays(e.target.value)}
                            required
                        />

                        <div className="btn-container">
                            <SubmitButton />
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
