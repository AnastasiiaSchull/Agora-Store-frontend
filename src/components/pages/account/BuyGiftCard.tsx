"use client";
import "@/styles/buy-gift-card.css";
import "@/styles/customer-service.css";
import "@/styles/globals.css";
import {useEffect, useRef, useState} from "react";
import { useTranslations } from "next-intl";
import SubmitButton from "@/components/ui/SubmitButton";
import api from "@/utils/axios";
import {LiqpayModel} from "@/types/liqpay";

type PaymentModel = {
    customerId: number;
    balance: number;
    expirationDate: string;
};

type Props = {
    customerId: number;
}

function BuyGiftCard({customerId}: Props)  {
    const t = useTranslations("CustomerService");
    const [data, setData] = useState<LiqpayModel>();
    const [formData, setFormData] = useState({
        balance: 0,
        expirationDate: "",
        customerId: customerId
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");
    const [submitSuccess, setSubmitSuccess] = useState("");
    const [liqpayData, setLiqpayData] = useState<LiqpayModel | null>(null);
    const liqpayFormRef = useRef<HTMLFormElement>(null);
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    useEffect(() => {
        if (liqpayData) {
            liqpayFormRef.current?.submit();
        }
    }, [liqpayData]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitError("");
        setSubmitSuccess("");

        try {
            console.log(formData.balance);
            const response = await api.post('api/gift-card/buy', formData);
            const liqpayData: LiqpayModel = await response.data;
            setLiqpayData(liqpayData);
            setFormData({ balance: 0, expirationDate: "", customerId: 0});


        } catch (error: any) {
            setSubmitError(error.message || "An error occurred");
        } finally {
            setIsSubmitting(false);
        }
    };
    return (
        <div className="buy-gift-card-container">
            <h1 className="page-title">
                {t("BUY GIFT CARD")}
            </h1>
            <form className="gift-card-form" onSubmit={handleSubmit}>
                <input
                    type="number"
                    name="balance"
                    //placeholder={t("yourName")}
                    value={formData.balance}
                    onChange={handleChange}
                    required
                />
                <input
                    type="date"
                    name="expirationDate"
                    //placeholder={t("yourName")}
                    value={formData.expirationDate}
                    onChange={handleChange}
                    required
                />
                {submitError && <p className="error-text">{submitError}</p>}
                {submitSuccess && <p className="success-text">{submitSuccess}</p>}
                <br />
                <div>
                    <SubmitButton isLoading={isSubmitting} color="white" />
                </div>
            </form>

            {liqpayData && (
                <form
                    ref={liqpayFormRef}
                    method="POST"
                    action="https://www.liqpay.ua/api/3/checkout"
                    style={{ display: "none" }}
                >
                    <input type="hidden" name="data" value={liqpayData.data} />
                    <input type="hidden" name="signature" value={liqpayData.signature} />
                </form>
            )}
        </div>
    );
}

export default BuyGiftCard;