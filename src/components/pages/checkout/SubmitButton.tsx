"use client";

import {useTranslations} from "next-intl";
import "@/styles/checkout.css";
import {usePathname, useRouter} from "next/navigation";
import {Cart} from "@/types/account";
import {useEffect, useRef, useState} from "react";
import {LiqpayModel} from "@/types/liqpay";
import api from "@/utils/axios";
import {Total} from "@/components/pages/checkout/GiftCardCodeForm";

type Props = {
    cart: Cart[];
    customerId: number;
};

type PaymentModel = {
    customerId: number;
    amount: number;
    cart: Cart[];
    giftCardId: number;
};

function SubmitButton({cart, customerId}: Props) {
    const t = useTranslations("Checkout");
    const router = useRouter();
    const pathname = usePathname();

    const currentLocale = pathname.split("/")[1];
    const [liqpayData, setLiqpayData] = useState<LiqpayModel | null>(null);
    const liqpayFormRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        if (liqpayData) {
            liqpayFormRef.current?.submit();
        }
    }, [liqpayData]);


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        // setSubmitError("");
        // setSubmitSuccess("");
        fetchLiqpayModel();
    }

    const fetchLiqpayModel = async () => {
        if (customerId === null) return;
        const selectedAddress = sessionStorage.getItem("selectedAddress");
        const giftCardId = sessionStorage.getItem("GiftCardId");
        const raw = sessionStorage.getItem("total");
        if (!raw) return;
        const total: Total = JSON.parse(raw);
        try {
            const giftCardIdNumber = Number(giftCardId);
            const dataToSend: PaymentModel = {
                customerId: customerId,
                amount: total.total,
                cart: cart,
                giftCardId: giftCardIdNumber
            };

            const response = await api.post("/api/checkout/pay", dataToSend, {
                headers: {
                    "Content-Type": "application/json",
                    "selectedAddress": `${selectedAddress}`
                }
            });

            if (response.status !== 200) {
                throw new Error("Payment request failed");
            }
            if(response.status === 200 && response.data != null) {
                const liqpayData: LiqpayModel = await response.data;
                setLiqpayData(liqpayData);
            }
            else{
                clearSessionStorage();
                router.push(`/${currentLocale}/account/orders`);
            }

        } catch (err) {
            console.error("Payment error:", err);
        }
    };

    const clearSessionStorage = () => {
        sessionStorage.removeItem("selectedAddress");
        sessionStorage.removeItem("GiftCardId");
        sessionStorage.removeItem("checkoutProducts");
        sessionStorage.removeItem("total");
    }


    return (
        <div>
            <input className="btn" type="submit" value={t("PAY")} onClick={handleSubmit}/>

            {liqpayData && (
                <form
                    ref={liqpayFormRef}
                    method="POST"
                    action="https://www.liqpay.ua/api/3/checkout"
                    style={{display: "none"}}
                >
                    <input type="hidden" name="data" value={liqpayData.data}/>
                    <input type="hidden" name="signature" value={liqpayData.signature}/>
                </form>
            )}
        </div>

    );
}

export default SubmitButton;
