"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter, useSearchParams } from "next/navigation";
import SubmitButton from "@/components/ui/SubmitButton";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import Image from "next/image";
import api from "@/utils/axios";
import "@/styles/auth.css";

function ResetPasswordPage() {
    const t = useTranslations("ResetPassword");
    const router = useRouter();
    const searchParams = useSearchParams();
    const token = searchParams.get("token");
    const email = searchParams.get("email");

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [passwordError, setPasswordError] = useState("");

    const validatePassword = (password: string) => {
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\W).{6,}$/;
        setPasswordError(
            passwordRegex.test(password) ? "" : t("PasswordRequirements")
        );
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setMessage("");

        if (!token) {
            setError(t("InvalidToken") || "Invalid or missing token.");
            return;
        }

        if (password !== confirmPassword) {
            setError(t("PasswordsDoNotMatch") || "Passwords do not match.");
            return;
        }

        try {
            const response = await api.post(
                "/api/account/reset-password",
                {
                    email,
                    token,
                    newPassword: password,
                },
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

            const responseMessage =
                response.data?.message || t("ResetSuccess") || "Password reset successfully.";
            setMessage(responseMessage);

            setTimeout(() => router.push("/en/login"), 2000);
        } catch (err: any) {
            const errorMessage =
                err?.response?.data?.message ||
                err?.message ||
                t("RequestFailed") ||
                "Password reset failed. Please try again.";
            setError(errorMessage);
            console.error("Reset password error:", err);
        }
    };

    return (
        <div className="auth-main-div">
            <div className="auth-right-section">
                <div className="auth-center-div">
                    <div className="auth-form-div">
                        <form className="container" onSubmit={handleSubmit}>
                            <h1 className="forgotPassword">{t("title")}</h1>

                            <input
                                type="password"
                                placeholder={t("NewPassword")}
                                required
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    validatePassword(e.target.value);
                                }}
                            />
                            {passwordError && <p className="error-text">{passwordError}</p>}

                            <input
                                type="password"
                                placeholder={t("ConfirmPassword")}
                                required
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />

                            {error && <p className="error-text">{error}</p>}
                            {message && (
                                <p className="success-text" style={{ marginLeft: "45px" }}>
                                    {message}
                                </p>
                            )}

                            <div className="btn-container">
                                <SubmitButton />
                            </div>
                        </form>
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

export default ResetPasswordPage;
