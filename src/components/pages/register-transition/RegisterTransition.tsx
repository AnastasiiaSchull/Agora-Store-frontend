"use client"

import { useTranslations } from "next-intl";
import CustomerButton from "@/components/ui/CustomerButton";
import "@/styles/auth.css";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import SellerButton from "@/components/ui/SellerButton";
import Image from "next/image";

function RegisterTransitionPage() {
    const locale = useTranslations("RegisterTransition");

    return (
        <div className="auth-main-div">
            <div className="auth-right-section">
                <div className="auth-center-div">
                    <div className="auth-form-div">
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

            <div className="auth-left-section">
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
