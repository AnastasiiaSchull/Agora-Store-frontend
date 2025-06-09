"use client"

import React, { useEffect, useState } from "react";
import StoreProfile from "@/components/pages/seller-profile/StoreProfile";
import "@/styles/menu-profile.css";
import "@/styles/profile.css";
import "@/styles/delivery-card.css";
import DeliveryCard from "@/components/ui/DeliveryCard";
import { useTranslations } from "next-intl";

type DeliveryOption = {
    type: string;
    price: number;
    estimatedDays: number;
};

type Props = {
    storeId: number;
};

export default function DeliveryOptionsPage({ storeId }: Props) {
    const [deliveryOptions, setDeliveryOptions] = useState<DeliveryOption[]>([]);
    const t = useTranslations("DeliveryOptions");

    useEffect(() => {
        async function fetchOptions() {
            try {
                console.log("Fetching for storeId:", storeId);
                if (isNaN(storeId)) {
                    console.log("Invalid ID");
                }
                const response = await fetch(`http://localhost:5193/api/delivery-options/${storeId}`);
                if (!response.ok) throw new Error("Failed to fetch delivery options");

                const data: DeliveryOption[] = await response.json();
                setDeliveryOptions(data);
            } catch (error) {
                console.error("Error loading delivery options:", error);
            }
        }

        fetchOptions();
    }, [storeId]);

    return (
        <div className="main-div">
            <div className="left-section">
                <StoreProfile storeId={storeId} />
            </div>

            <div className="right-section">
                <div className="delivery-grid">
                    <h1 className="delivery-title">{t("title")}</h1>
                    {deliveryOptions.length > 0 ? (
                        deliveryOptions.map((option, index) => (
                            <DeliveryCard
                                key={index}
                                type={option.type}
                                estimatedDays={option.estimatedDays}
                                price={option.price}
                            />
                        ))
                    ) : (
                        <p>{t("deliveryAvailable")}</p>
                    )}
                </div>
            </div>
        </div>
    );
}
