"use client";

import {useTranslations} from "next-intl";
import "@/styles/checkout.css";
import {usePathname, useRouter} from "next/navigation";
import {Cart} from "@/types/account";
import {useEffect, useState} from "react";
import Cookies from "js-cookie";
import decryptData from "@/services/session";
import {LiqpayModel} from "@/types/liqpay";

type Props = {
    amount: number;
    cart: Cart[];
    customerId: number;
};

type PaymentModel = {
    customerId: number;
    amount: number;
    cart: Cart[];
};

function SubmitButton({amount, cart, customerId}: Props) {
    const t = useTranslations("Checkout");
    const router = useRouter();
    const pathname = usePathname();

    const currentLocale = pathname.split("/")[1];
    const [data, setData] = useState<LiqpayModel>();

    useEffect(() => {
        const fetchLiqpayModel = async () => {
            if (customerId === null) return;
            const selectedAddress = sessionStorage.getItem("selectedAddress");
            try {
                const dataToSend: PaymentModel = {
                    customerId: customerId,
                    amount: amount,
                    cart: cart
                };

                const response = await fetch("http://localhost:5193/api/checkout/pay", {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                        "selectedAddress": `${selectedAddress}`

                    },
                    body: JSON.stringify(dataToSend)
                });

                if (!response.ok) {
                    throw new Error("Payment request failed");
                }

                const liqpayData: LiqpayModel = await response.json();
                setData(liqpayData);
            } catch (err) {
                console.error("Payment error:", err);
            }
        };

        fetchLiqpayModel();
    }, [customerId]);

    return (
        <form method="POST" action="https://www.liqpay.ua/api/3/checkout">
            <input type="hidden" name="data" value={data?.data ?? ""} />
            <input type="hidden" name="signature" value={data?.signature ?? ""} />
            <input className="btn" type="submit" value={t("PAY")} />
        </form>
    );
}

export default SubmitButton;
