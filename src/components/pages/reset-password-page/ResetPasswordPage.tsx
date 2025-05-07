"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter, useSearchParams } from "next/navigation";
import SubmitButton from "@/components/ui/SubmitButton";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import Image from "next/image";

function ResetPasswordPage() {
    const locale = useTranslations("ResetPassword");
    const router = useRouter();
    const searchParams = useSearchParams();
    const token = searchParams.get("token");

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [passwordError, setPasswordError] = useState("");

    const validatePassword = (password: string) => {
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\W).{6,}$/;
        setPasswordError(passwordRegex.test(password) ? "" : locale("PasswordRequirements"));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setMessage("");

        if (!token) {
            setError(locale("InvalidToken"));
            return;
        }

        if (password !== confirmPassword) {
            setError(locale("PasswordsDoNotMatch"));
            return;
        }

        try {
            const email = searchParams.get("email");

            const response = await fetch("http://localhost:5193/api/account/reset-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, token, newPassword: password })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || locale("ResetFailed"));
            }

            setMessage(locale("ResetSuccess"));
            setTimeout(() => router.push("/en/login"), 2000);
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
                            <h1 className="forgotPassword">{locale("title")}</h1>

                            <input
                                type="password"
                                placeholder={locale("NewPassword")}
                                required
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    validatePassword(e.target.value);
                                }}
                            />
                            {passwordError && <p className="error-text">{passwordError}</p>}
                            <input
                                type="password"
                                placeholder={locale("ConfirmPassword")}
                                required
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />

                            {error && <p className="error-text">{error}</p>}
                            {message && <p className="success-text" style={{ marginLeft: "45px" }}>{message}</p>}

                            <div className="btn-container">
                                <SubmitButton />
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

export default ResetPasswordPage;
