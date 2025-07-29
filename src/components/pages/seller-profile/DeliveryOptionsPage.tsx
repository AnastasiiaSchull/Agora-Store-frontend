"use client"

import React, { useEffect, useState } from "react";
import StoreProfile from "@/components/pages/seller-profile/StoreProfile";
import "@/styles/menu-profile.css";
import "@/styles/profile.css";
import "@/styles/delivery-card.css";
import DeliveryCard from "@/components/ui/DeliveryCard";
import { useTranslations } from "next-intl";
import Link from "next/link";
import Swal from "sweetalert2";

type DeliveryOption = {
    id: number;
    type: string;
    price: number;
    estimatedDays: number;
};

type Props = {
    storeId: number;
};

export default function DeliveryOptionsPage( props: { params: Props } ) {
    const storeId = props.params.storeId;

    const [deliveryOptions, setDeliveryOptions] = useState<DeliveryOption[]>([]);
    const t = useTranslations("DeliveryOptions");

    useEffect(() => {
        async function fetchOptions() {
            try {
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

    const handleDelete = async (deliveryId: number) => {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "This will delete the delivery option.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, delete it!",
        });

        if (result.isConfirmed) {
            try {
                const response = await fetch(`http://localhost:5193/api/delivery-options/${deliveryId}`, {
                    method: "DELETE",
                });
                if (!response.ok) throw new Error("Failed to delete");

                setDeliveryOptions((prev) => prev.filter(opt => opt.id !== deliveryId));

                Swal.fire("Deleted!", "The delivery option has been deleted.", "success");
            } catch (error) {
                Swal.fire("Error", "Could not delete delivery option", "error");
            }
        }
    };

    return (
        <div className="main-div">
            <div className="left-section">
                <StoreProfile storeId={storeId} />
            </div>

            <div className="right-section">
                <div className="delivery-grid">
                    <h1 className="delivery-title">{t("title")}</h1>
                    {deliveryOptions.length > 0 ? (
                        deliveryOptions.map((option) => (
                            <DeliveryCard
                                key={option.id}
                                type={option.type}
                                estimatedDays={option.estimatedDays}
                                price={option.price}
                                deliveryId={option.id}
                                storeId={storeId}
                                onDelete={() => handleDelete(option.id)}
                            />
                        ))
                    ) : (
                        <p>{t("deliveryAvailable")}</p>
                    )}

                    {/*<Link href={`/en/seller-profile/stores/${storeId}/delivery-options/add`}>
                        <button className="add-delivery-button">ADD DELIVERY</button>
                    </Link>*/}
                </div>
            </div>
        </div>
    );
}
