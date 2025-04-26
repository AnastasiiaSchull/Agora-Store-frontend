"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import SendLinkButton from "@/components/ui/SendLinkButton";
import "@/styles/reg-user.css";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import Image from "next/image";


function ForgotPasswordPage() {
    const locale = useTranslations("ForgotPassword");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [emailError, setEmailError] = useState("");

    const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        setEmailError(emailRegex.test(email) ? "" : locale("InvalidEmail"));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage("");
        setError("");

        try {
            const response = await fetch("http://localhost:5193/api/account/forgot-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || locale("RequestFailed"));
            }

            setMessage(locale("CheckEmail"));
        } catch (error) {
            setError(locale("RequestFailed"));
        }
    };

    return (
        <div className="main-div">
            <div className="right-section">
                <div className="center-div">
                    <div className="form-div">
                        <form className="container" onSubmit={handleSubmit}>
                            <h1 className="forgotPassword">{locale("title")}?</h1>

                            <div>
                                <p className="forgot">{locale("Description")}</p>
                            
                                <input
                                    type="email"
                                    placeholder={locale("Email")}
                                    value={email}
                                    required
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        validateEmail(e.target.value);
                                    }}
                                />
                                {emailError && <p className="error-text">{emailError}</p>}
                                {error && <p className="error-text">{error}</p>}
                                {message && <p className="success-text" style={{ marginLeft: "45px" }}>{message}</p>}
                            </div>

                            <div className="btn-container">
                                <SendLinkButton />
                            </div>
                        </form>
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

export default ForgotPasswordPage;
