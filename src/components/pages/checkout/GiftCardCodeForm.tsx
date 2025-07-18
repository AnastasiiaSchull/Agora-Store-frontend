"use client"

import {SummaryData} from "@/components/pages/checkout/CheckoutSummary";
import "@/styles/checkout.css";
import {useState} from "react";
import api from "@/utils/axios";

function GiftCardCodeForm() {
    const [code, setCode] = useState("");
    const [submitError, setSubmitError] = useState("");
    const [submitSuccess, setSubmitSuccess] = useState("");
    const updateTotal = (newSummaryData: SummaryData) => {
        sessionStorage.setItem('total', JSON.stringify(newSummaryData));
        window.dispatchEvent(new CustomEvent("totalUpdated", {detail: newSummaryData}));
    };

    const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        try {
            const responce = await api.get(`/api/gift-card/get-by-code/${code}`);

            if(responce.data.ok){
                setSubmitSuccess("Request successful");
                setSubmitError("");
                setCode("");
                // updateTotal()
            }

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