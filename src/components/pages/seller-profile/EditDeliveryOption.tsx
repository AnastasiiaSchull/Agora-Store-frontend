"use client";

import React, { useState, useEffect } from "react";
import StoreProfile from "@/components/pages/seller-profile/StoreProfile";
import "@/styles/menu-profile.css";
import "@/styles/profile.css";
import "@/styles/add-delivery.css";
import SubmitButton from "@/components/ui/SubmitButton";
import { useRouter } from "next/navigation";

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

    useEffect(() => {
        async function fetchDeliveryOption() {
            try {
                const res = await fetch(`http://localhost:5193/api/delivery-options/option/${deliveryOptionId}`);
                if (res.ok) {
                    const data = await res.json();
                    setType(data.type);
                    console.log("Received data:", data);
                    setPrice(data.price.toString());
                    setEstimatedDays(data.estimatedDays.toString());
                } else {
                    alert("Failed to load delivery option");
                }
            } catch (error) {
                console.error(error);
                alert("Error occurred while loading delivery option");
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
                alert("Delivery option updated successfully");
                router.push(`/en/seller-profile/stores/${storeId}/delivery-options`);
            } else {
                console.log(JSON.stringify(deliveryOption));
                console.log("storeId:", storeId);
                alert("Failed to update delivery option");
            }
        } catch (error) {
            console.error(error);
            alert("Error occurred");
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
                        <h2 className="delivery-title">EDIT DELIVERY OPTION</h2>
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
                            placeholder="Price"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            step="0.01"
                            required
                        />
                        <input
                            style={{ marginTop: "15px" }}
                            type="number"
                            placeholder="Estimated Days"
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
