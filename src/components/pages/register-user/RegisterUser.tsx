"use client"

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import SubmitButton from "@/components/ui/SubmitButton";
// import "@/styles/reg-user.css";
import "@/styles/auth.css";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import Image from "next/image";
import GoogleAuth from "./GoogleAuth";
import PasswordInput from "@/components/ui/PasswordInput";
import api from "@/utils/axios";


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
            const response = await api.get(`/api/account/check-email?email=${encodeURIComponent(email)}`);
            const data = await response.data;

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
            const response = await api.post("/api/account/register-user", requestData,{
                headers: {
                    "Content-Type": "application/json",
                },
            });
            if (response.status !== 201) {
                throw new Error("Failed to register user");
            }
            const data =  response.data;

            setSubmitSuccess(locale("RegistrationSuccess"));
            localStorage.setItem("userId", data.userId);
            document.cookie = `jwt=${data.jwt}; path=/; max-age=1800; SameSite=None; Secure`;
            document.cookie = `id=${data.encryptedId}; path=/; max-age=1800; SameSite=None; Secure`;
            document.cookie = `role=${data.encryptedRole}; path=/; max-age=1800; SameSite=None; Secure`;
            document.cookie = `userId=${data.encryptedUserId}; path=/; max-age=1800; SameSite=None; Secure`;
            setTimeout(() => {
                router.push("/en"); // Перенаправление на страницу входа
            }, 1000);
        } catch (error) {
            setSubmitError(locale("RegistrationFailed"));
            console.log("E", error)
        }finally {
            setIsSubmitting(false); // stop submitting
        }
    };

    return (
        <div className="auth-main-div">
            <div className="auth-right-section">
                <div className="auth-center-div">
                    <div className="auth-form-div">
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

export default RegisterUserPage;
