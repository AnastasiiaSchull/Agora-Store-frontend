import React from "react";
import Link from "next/link";

type Props = {
    type: string;
    estimatedDays: number;
    price: number;
    deliveryId: number;
    storeId: number;
    onDelete?: () => void;
};

export default function DeliveryCard({ type, estimatedDays, price, deliveryId, storeId, onDelete }: Props) {
    return (
        <div className="delivery-card">
            <div>
                <h2 className="delivery-type">{type}</h2>
                <p className="delivery-estimate">
                    Estimated: {estimatedDays} {estimatedDays > 1 ? "days" : "day"}
                </p>
            </div>
            <div className="delivery-price">
                <h2 style={{ textAlign: "right" }}>{price.toFixed(2)}$</h2>
                <div className="delivery-buttons">
                    <Link style={{ textAlign: "right" }} href={`/en/seller-profile/stores/${storeId}/delivery-options/update/${deliveryId}`}>
                        <button className="btn">Edit</button>
                    </Link>
                    <button style={{ textAlign: "right", marginRight: "-40px" }} className="btn" onClick={onDelete}>Delete</button>
                </div>
            </div>
        </div>
    );
}
