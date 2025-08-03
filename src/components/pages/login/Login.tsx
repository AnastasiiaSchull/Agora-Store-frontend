"use client";

import {useTranslations} from "next-intl";
import Image from "next/image";
import "@/styles/auth.css";
import SubmitButton from "@/components/ui/SubmitButton";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import {useSearchParams} from "next/navigation";
import {usePathname, useRouter} from "next/navigation";
import PasswordInput from "@/components/ui/PasswordInput";
import React, {useState} from "react";
import GoogleAuth from "@/components/pages/login/GoogleAuth";
import api from "@/utils/axios";


function Login() {
    const locale = useTranslations("Auth");
    const searchParams = useSearchParams();
    const error = searchParams.get("error");
    const pathname = usePathname();
    const currentLocale = pathname.split("/")[1];
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);


    const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsLoading(true); // start loading

        const formData = new FormData(event.currentTarget);
        const email = formData.get("email") as string;
        const password = formData.get("password") as string;

        try {
            const response = await api.post("/api/account/login", {email, password}, {
                withCredentials: true,
                headers: {"Content-Type": "application/json"}
            });
            if (response.status !== 200) {
                const errorData = await response.data;
                router.push(`/${currentLocale}/login?error=${encodeURIComponent(errorData)}`);
            } else {
                const data = await response.data;
                localStorage.setItem("userId", data.userId);
                document.cookie = `jwt=${data.jwt}; path=/; max-age=1800; SameSite=None; Secure`;
                document.cookie = `id=${data.encryptedId}; path=/; max-age=1800; SameSite=None; Secure`;
                document.cookie = `role=${data.encryptedRole}; path=/; max-age=1800; SameSite=None; Secure`;
                document.cookie = `userId=${data.encryptedUserId}; path=/; max-age=1800; SameSite=None; Secure`;
                router.push(`/${currentLocale}/`);
            }
        } catch (error) {
            console.error("Error", error);
        } finally {
            setIsLoading(false); //stop loading
        }
    };

    return (
        <div className="auth-main-div">
            {/* <h1>{locale('title')}</h1> */}

            <div className="auth-right-section">
                <div className="auth-center-div">
                    <div className="auth-form-div">
                        <h1>{locale("title")}</h1>
                        <form onSubmit={onSubmit}>
                            <input
                                placeholder="Email"
                                type="email"
                                name="email"
                                required
                            ></input>
                            <PasswordInput
                                name="password"
                                placeholder="Password"
                                required
                            />

                            <div className="error-div">
                                {error && <p style={{color: "red"}}>{locale(error)}</p>}
                            </div>

                            <div className="remember-forgot">
                                <div className="checkbox-container">
                                    <input
                                        type="checkbox"
                                        id="rememberMe"
                                        name="rememberMe"
                                        className="checkbox"
                                    />
                                    <label htmlFor="rememberMe">{locale("rememberMe")}</label>
                                </div>
                                <a href="/en/forgot-password" className="forgot-password">
                                    {locale("forgetPassword")}
                                </a>
                            </div>

                            <div className="btn-container">
                                <SubmitButton isLoading={isLoading} color="white"/>
                            </div>
                            <div className="separator">
                                <div className="line"></div>
                                <span className="or">or</span>
                                <div className="line"></div>
                            </div>
                            <div className="btn-container">
                                <GoogleAuth/>
                            </div>
                            <p>
                                {locale("dontHaveAccount")} <a href="/en/register-user">{locale("signUp")}</a>
                            </p>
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
                <LanguageSwitcher/>
            </div>
        </div>
    );
}

export default Login;
