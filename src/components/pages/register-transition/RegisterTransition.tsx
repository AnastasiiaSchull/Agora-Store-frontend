"use client"

import { useTranslations } from "next-intl";
import CustomerButton from "@/components/ui/customerButton";
import "@/styles/reg-user.css";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import SellerButton from "@/components/ui/sellerButton";
import Image from "next/image";

function RegisterTransitionPage() {
    const locale = useTranslations("RegisterTransition");

    return (
        <div className="main-div">
            <div className="right-section">
                <div className="center-div">
                    <div className="form-div">
                        <h1>{locale("title")}</h1>

                        <div className="btn-container2">
                            <a href="/en/register-user"><CustomerButton /></a>
                        </div>

                        <div className="btn-container2">
                            <a href="/en/register-business"><SellerButton /></a>
                        </div>
                    </div>
                </div>
            </div>

            <div className="left-section">
                <Image
                    src="/52b77e8ceb16e0801b375cb91226bde0.jpeg"
                    alt="Sunflowers"
                    layout="fill"
                    objectFit="cover"
                />
                <LanguageSwitcher />
            </div>
        </div>
    );
}

export default RegisterTransitionPage;
