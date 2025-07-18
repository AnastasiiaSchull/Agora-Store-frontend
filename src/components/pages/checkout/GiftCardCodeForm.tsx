"use client"

import {SummaryData} from "@/components/pages/checkout/CheckoutSummary";
import "@/styles/checkout.css";
import {useState} from "react";
import api from "@/utils/axios";

export interface Total {
    deliveriesPrice: number;
    total: number;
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


        } catch (error: any) {
            console.error(error);
            if (error.response.status == 400) {
                setSubmitError(error.response.data.message || "Something went wrong");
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