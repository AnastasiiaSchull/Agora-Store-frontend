"use client"
import StoreProfile from "@/components/pages/seller-profile/StoreProfile";
import {useTranslations} from "next-intl";
import {Roboto_Condensed} from "next/font/google";
import "@/styles/profile.css";
import "@/styles/profile.css";
import "@/styles/your-orders.css";
import {Store} from "@/services/fetch-stores";
import Image from "next/image";
import {useEffect, useRef, useState} from "react";
import api from "@/utils/axios";
import {LiqpayModel} from "@/types/liqpay";

const robotoCondensed = Roboto_Condensed({subsets: ['latin'], weight: ['400', '600']});

interface Props {
    id: number;
    store: Store;
}

function WithdrawFunds({id, store}: Props) {
    const locale = useTranslations("AdminBusiness");
    const [submitError, setSubmitError] = useState("");
    const [submitSuccess, setSubmitSuccess] = useState("");
    const [liqpayData, setLiqpayData] = useState<LiqpayModel | null>(null);
    const liqpayFormRef = useRef<HTMLFormElement>(null);
    const [formData, setFormData] = useState({
        amount: 0,
        cardNumber: "",
        storeId: store.id,
    });

    useEffect(() => {
        if (liqpayData) {
            liqpayFormRef.current?.submit();
        }
    }, [liqpayData]);
    // const handleClick = async () => {
    //     const responce = await api.post("/api/stores/get-liqpay-model", formData);
    //     if (error.status == 400) {
    //         setSubmitError(responce.data);
    //     }
    // }
    const handleClick = async () => {
        try {
            const response = await api.post("/api/stores/get-liqpay-model", formData);
            setSubmitSuccess("Request successful");
            setSubmitError("");
            setFormData({amount: 0, cardNumber: "", storeId: store.id});
            setLiqpayData(response.data);

        } catch (error: any) {
            console.error(error);
            if (error.response.status == 400) {
                setSubmitError(error.response.data || "Something went wrong");
            }
            if (error.response.status == 500) {
                setSubmitError("Server error");
            }
        }
    };


    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({...formData, [e.target.name]: e.target.value});
        console.log(e.target.value);
    };
    useEffect(() => {
        console.log(submitError);
    }, [submitError]);
    return (
        <div className="main-div">
            <div className="left-section">
                <StoreProfile storeId={id}/>
            </div>
            <div className="right-section">
                <h1 className={`${robotoCondensed.className}`}>{locale("WITHDRAW FUNDS")}</h1>
                <div className={"withdraw-funds-block"}>
                    <p>Balance: ${store.fundsBalance}</p>
                </div>
                <form className={"withdraw-funds-block"}>
                    <Image src="/icons/card.png" alt="Card Icon" width={40} height={40}/>
                    <input
                        name="amount"
                        type="number"
                        placeholder="Amount"
                        inputMode="numeric"
                        onChange={handleChange}
                    />

                    <input name={"cardNumber"} type="tel" inputMode="numeric" pattern="[0-9\s]{13,19}"
                           autoComplete="cc-number" maxLength={19} onChange={handleChange}
                           placeholder="xxxx xxxx xxxx xxxx" required/>
                </form>
                {submitError && <p className="error-text">{submitError}</p>}
                {submitSuccess && <p className="success-text">{submitSuccess}</p>}
                <input type={"submit"} onClick={handleClick} className={"withdraw-funds-submit-btn"}/>

                {liqpayData && (
                    <form
                        ref={liqpayFormRef}
                        method="POST"
                        action="https://www.liqpay.ua/api/request"
                        style={{display: "none"}}
                    >
                        <input type="hidden" name="data" value={liqpayData.data}/>
                        <input type="hidden" name="signature" value={liqpayData.signature}/>
                    </form>
                )}
            </div>


        </div>
    )
};
export default WithdrawFunds;
