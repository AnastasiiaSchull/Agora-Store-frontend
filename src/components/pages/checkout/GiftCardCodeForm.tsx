"use client"

import {SummaryData} from "@/components/pages/checkout/CheckoutSummary";
import "@/styles/checkout.css";
import {useState} from "react";
import api from "@/utils/axios";

export interface Total {
    deliveriesPrice: number;
    total: number;
}
type CheckoutProduct = {
    productId: number;
    quantity: number;
    price: number;
    deliveryPrice: number;
    deliveryOptionId: number;
}

function GiftCardCodeForm() {
    const [code, setCode] = useState("");
    const [submitError, setSubmitError] = useState("");
    const [submitSuccess, setSubmitSuccess] = useState("");

    const updateTotal = (modifier: (prev: Total) => Total) => {
        const raw = sessionStorage.getItem("total");
        if (!raw) return;

        try {
            const current: Total = JSON.parse(raw);
            const updated = modifier(current);
            if(updated.total === 0 || updated.deliveriesPrice > updated.total)
                updated.deliveriesPrice = 0;
            sessionStorage.setItem("total", JSON.stringify(updated));
            window.dispatchEvent(new CustomEvent<Total>("totalUpdated", {
                detail: updated,
            }));

            const rawProducts = sessionStorage.getItem("checkoutProducts");
            if (!rawProducts) return;

            const products: (CheckoutProduct)[] = JSON.parse(rawProducts);

            const newProducts = products.map(p => {
                // Если у товара deliveryPrice больше, чем весь available total — обнуляем
                const safeDelivery = p.deliveryPrice > updated.total
                    ? 0
                    : p.deliveryPrice;

                // (Опционально) Пересчитываем итоговую сумму по товару
                const itemSubtotal = p.price * p.quantity;
                const itemTotal = itemSubtotal + safeDelivery;

                return {
                    ...p,
                    deliveryPrice: safeDelivery,
                    itemTotal,
                };
            });
            sessionStorage.setItem("checkoutProducts", JSON.stringify(newProducts));

        } catch (e) {
            console.error("Ошибка при чтении или обновлении total из sessionStorage:", e);
        }
    };

    const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        try {
            const responce = await api.get(`/api/gift-card/get-by-code/${code}`);

                setSubmitSuccess("Request successful");
                setSubmitError("");
                setCode("");
                updateTotal((prev) => ({
                    ...prev,
                    total: Math.max(prev.total - responce.data.balance, 0)
                }));
                sessionStorage.setItem("GiftCardId", JSON.stringify(responce.data.id));

        } catch (error: any) {
            console.error(error);
            if (error.response.status == 400) {
                setSubmitError(error.response.data || "Something went wrong");
            }
            if (error.response.status == 500) {
                setSubmitError("Server error");
            }
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setCode(e.target.value);
    };
    return (
        <div>
            <form onSubmit={onSubmit}>
                <input type="text" name="code" onChange={handleChange}/>
                <input type="submit" className={"btn-for-gift-card-form"} value="Confirm"/>

            </form>
            {submitError && <p className="error-text">{submitError}</p>}
            {submitSuccess && <p className="success-text">{submitSuccess}</p>}
        </div>


    );
}

export default GiftCardCodeForm;