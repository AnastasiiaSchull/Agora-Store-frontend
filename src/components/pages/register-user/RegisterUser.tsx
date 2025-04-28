"use client"

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import SubmitButton from "@/components/ui/SubmitButton";
import "@/styles/reg-user.css";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import Image from "next/image";
import GoogleAuth from "./GoogleAuth";
import PasswordInput from "@/components/ui/PasswordInput";


function RegisterUserPage() {
    const locale = useTranslations("RegisterUser");
    const router = useRouter();
    const [formData, setFormData] = useState({
        productName: "",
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
    const [isSubmitting, setIsSubmitting] = useState(false);


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const validateEmail = async (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            setEmailError(locale("InvalidEmail"));
            return;
        }

        try {
            // check if email already exists
            const response = await fetch(`http://localhost:5193/api/account/check-email?email=${encodeURIComponent(email)}`);
            const data = await response.json();
            if (data.exists) {
                setEmailError(locale("EmailAlreadyExists"));
            } else {
                setEmailError("");
            }
        } catch (error) {
            console.error("Error checking email:", error);
            setEmailError(locale("EmailCheckError"));
        }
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
        setIsSubmitting(true); // start submitting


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
                credentials: "include",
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
        }finally {
            setIsSubmitting(false); // stop submitting
        }
    };

    return (
        <div className="main-div">
            <div className="right-section">
                <div className="center-div">
                    <div className="form-div">
                        <form className="container" onSubmit={handleSubmit}>
                            <h1>{locale("title")}</h1>

                            <input type="text" placeholder={locale("FirstName")} name="name" required onChange={handleChange} />
                            <input type="text" placeholder={locale("LastName")} name="surname" required onChange={handleChange} />                            
                            <input
                                type="email"
                                placeholder={locale("Email")}
                                name="email"
                                required
                                onChange={handleChange}
                                onBlur={(e) => validateEmail(e.target.value)}
                            />
                            {emailError && <p className="error-text">{emailError}</p>}
                            <input type="tel" placeholder={locale("PhoneNumber")} name="phoneNumber" required onChange={handleChange} />
                            <PasswordInput
                                placeholder={locale("Password")}
                                name="password"
                                required
                                 className="register-user-input"
                                onChange={(e) => {
                                    handleChange(e);
                                    validatePassword(e.target.value);
                                }}
                            />
                            {passwordError && <p className="error-text">{passwordError}</p>}
                            <PasswordInput
                                placeholder={locale("ConfirmPassword")}
                                name="confirmPassword"
                                required
                                className="register-user-input"
                                onChange={handleChange}
                            />
                            {formData.confirmPassword && formData.confirmPassword !== formData.password && (
                                <p className="error-text">{locale("PasswordsDoNotMatch")}</p>
                            )}

                            {submitError && <p className="error-text">{submitError}</p>}
                            {submitSuccess && <p className="success-text">{submitSuccess}</p>}

                            <div className="btn-container">
                                <SubmitButton isLoading={isSubmitting} color="white"/>
                            </div>

                            <div className="separator">
                                <div className="line"></div>
                                <span className="or">or</span>
                                <div className="line"></div>
                            </div>

                            <div className="google-btn">
                                <div className="btn-container">
                                    <GoogleAuth />
                                </div>
                            </div>

                            <div className="account">
                                <p>
                                    {locale("doHaveAccount")} <a href="/en/login">{locale("logIn")}</a>
                                </p>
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

export default RegisterUserPage;
