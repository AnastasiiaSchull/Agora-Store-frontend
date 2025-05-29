import React from "react";

type Props = {
    type: string;
    estimatedDays: number;
    price: number;
};

export default function DeliveryCard({ type, estimatedDays, price }: Props) {
    return (
        <div className="delivery-card">
            <div>
                <h2 className="delivery-type">{type}</h2>
                <p className="delivery-estimate">
                    Estimated: {estimatedDays} {estimatedDays > 1 ? "days" : "day"}
                </p>
            </div>
            <div className="delivery-price">
                <h2>{price.toFixed(2)}$</h2>
            </div>
        </div>
    );
}
