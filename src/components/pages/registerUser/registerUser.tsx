"use client"

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import SubmitButton from "@/components/ui/submitButton";
import "@/styles/regUser.css";

function RegisterUserPage() {
    const locale = useTranslations("RegisterUser");
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: "",
        surname: "",
        email: "",
        phoneNumber: "",
        password: "",
        confirmPassword: ""
    });

    const [emailError, setEmailError] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const [submitError, setSubmitError] = useState("");
    const [submitSuccess, setSubmitSuccess] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        setEmailError(emailRegex.test(email) ? "" : locale("InvalidEmail"));
    };

    const validatePassword = (password: string) => {
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\W).{6,}$/;
        setPasswordError(
            passwordRegex.test(password)
                ? ""
                : locale("PasswordRequirements")
        );
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitError("");
        setSubmitSuccess("");

        if (formData.password !== formData.confirmPassword) {
            setSubmitError(locale("PasswordsDoNotMatch"));
            return;
        }

        const { confirmPassword, ...requestData } = formData;

        try {
            const response = await fetch("http://localhost:5193/api/account/register-user", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(requestData),
            });

            if (!response.ok) {
                throw new Error("Failed to register user");
            }

            setSubmitSuccess(locale("RegistrationSuccess"));
            setTimeout(() => {
                router.push("/en"); // Перенаправление на страницу входа
            }, 2000);
        } catch (error) {
            setSubmitError(locale("RegistrationFailed"));
        }
    };

    return (
        <form className="container" onSubmit={handleSubmit}>
            <div className="title">{locale("title")}</div>

            <input type="text" placeholder={locale("FirstName")} name="name" required onChange={handleChange} />
            <input type="text" placeholder={locale("LastName")} name="surname" required onChange={handleChange} />
            <input
                type="email"
                placeholder={locale("Email")}
                name="email"
                required
                onChange={(e) => {
                    handleChange(e);
                    validateEmail(e.target.value);
                }}
            />
            {emailError && <p className="error-text">{emailError}</p>}
            <input type="tel" placeholder={locale("PhoneNumber")} name="phoneNumber" required onChange={handleChange} />

            <input
                type="password"
                placeholder={locale("Password")}
                name="password"
                required
                onChange={(e) => {
                    handleChange(e);
                    validatePassword(e.target.value);
                }}
            />
            {passwordError && <p className="error-text">{passwordError}</p>}
            <input
                type="password"
                placeholder={locale("ConfirmPassword")}
                name="confirmPassword"
                required
                onChange={handleChange}
            />
            {formData.confirmPassword && formData.confirmPassword !== formData.password && (
                <p className="error-text">{locale("PasswordsDoNotMatch")}</p>
            )}

            {submitError && <p className="error-text">{submitError}</p>}
            {submitSuccess && <p className="success-text">{submitSuccess}</p>}

            <div className="btn-container">
                <SubmitButton />
            </div>
        </form>
    );
}

export default RegisterUserPage;
