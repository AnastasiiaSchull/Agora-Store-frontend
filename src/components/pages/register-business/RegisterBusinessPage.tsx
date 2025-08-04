"use client"

import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import "@/styles/auth.css";
import "@/styles/reg-business.css";
import SubmitButton from "@/components/ui/SubmitButton";
import { usePathname, useRouter } from "next/navigation";
import PasswordInput from "@/components/ui/PasswordInput";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import Link from "next/link";
import Image from "next/image";
import api from "@/utils/axios";

function RegisterBusinessPage() {
  const locale = useTranslations("RegBusiness");
  const localeUs = useTranslations("RegisterUser");
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = pathname.split("/")[1];
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [countries, setCountries] = useState<{ id: number; name: string }[]>([]);
  const [formData, setFormData] = useState({
    productName: "",
    surname: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
    storeName: "",
    appartement: "",
    building: "",
    street: "",
    postalCode: "",
    city: "",
    countryId: "",
  });

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await api.get("/api/countries");
        const data = await response.data;
        setCountries(data);
      } catch (error) {
        console.error("Error fetching countries:", error);
      }
    };

    fetchCountries();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateEmail = async (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setEmailError(localeUs("InvalidEmail"));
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
        : localeUs("PasswordRequirements")
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    setSubmitSuccess("");
    setIsSubmitting(true); // start loading

    if (emailError) {
      setSubmitError(locale("FixErrorsBeforeSubmitting"));
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setSubmitError(localeUs("PasswordsDoNotMatch"));
      return;
    }

    // Исключаем confirmPassword
    const { confirmPassword, ...requestData } = formData;

    try {
      const response = await api.post("/api/account/register-seller",requestData, {
        headers: {
          "Content-Type": "application/json",
        }
      });

      if (response.status !== 200) {
        throw new Error("Failed to register business");
      }
      const data = await response.data;
      setSubmitSuccess(localeUs("RegistrationSuccess"));
      localStorage.setItem("userId", data.userId);
      document.cookie = `jwt=${data.jwt}; path=/; max-age=1800; SameSite=None; Secure`;
      document.cookie = `id=${data.encryptedId}; path=/; max-age=1800; SameSite=None; Secure`;
      document.cookie = `role=${data.encryptedRole}; path=/; max-age=1800; SameSite=None; Secure`;
      document.cookie = `userId=${data.encryptedUserId}; path=/; max-age=1800; SameSite=None; Secure`;
      setTimeout(() => {
        router.push(`/${currentLocale}/`); // Перенаправление на Home Page
      }, 2000);

    } catch (error) {
      setSubmitError(localeUs("RegistrationFailed"));
    } finally {
      setIsSubmitting(false); // end loading
    }

  };

  return (
    <div className="page">
      <div className="header">
        <Link href="/" className="logo">
          <Image src="/icons/agora.svg" alt="Agora Logo" width={150} height={39} className="logo-img"/>
        </Link>
        <div className="language-switcher">
          <LanguageSwitcher />
        </div>
      </div>
      <div className="background">
        <form className="container" onSubmit={handleSubmit}>
          <div className="title">{locale("title")}</div>

          <div className="section-title">{locale("contactInformation")}</div>
          <input type="text" placeholder={localeUs("FirstName")} name="name" required onChange={handleChange} />
          <input type="text" placeholder={localeUs("LastName")} name="surname" required onChange={handleChange} />
          <input
            type="email"
            placeholder={localeUs("Email")}
            name="email"
            required
            onChange={handleChange}
            //onBlur — срабатывает, когда элемент теряет фокус
            onBlur={(e) => validateEmail(e.target.value)}
          />
          {emailError && <p className="error-text">{emailError}</p>}
          <input type="tel" placeholder={locale("businessPhone")} name="phoneNumber" required onChange={handleChange} />

          <div className="section-title">{localeUs("Password")}</div>
          <div className="info-div">{locale("passwordRequirement")}.</div>
          <PasswordInput
            placeholder={localeUs("Password")}
            name="password"
            required
            className="register-business-input"
            onChange={(e) => {
              handleChange(e);
              validatePassword(e.target.value);
            }}
          />
          {passwordError && <p className="error-text">{passwordError}</p>}
          <PasswordInput
            placeholder={localeUs("ConfirmPassword")}
            name="confirmPassword"
            required
            className="register-business-input"
            onChange={handleChange}
          />
          {formData.confirmPassword && formData.confirmPassword !== formData.password && (
            <p className="error-text">{localeUs("PasswordsDoNotMatch")}</p>
          )}

          <div className="section-title">{locale("businessInformation")}</div>
          <input type="text" placeholder={locale("businessName")} name="storeName" required onChange={handleChange} />

          <div className="section-title">{locale("businessAddress")}</div>
          <div className="info-div">{locale("ifManyAddress")}.</div>
          <input type="text" placeholder={locale("appartement")} name="appartement" onChange={handleChange} />
          <input type="text" placeholder={locale("building")} name="building" required onChange={handleChange} />
          <input type="text" placeholder={locale("street")} name="street" required onChange={handleChange} />
          <input type="text" placeholder={locale("ZIPcode")} name="postalCode" required onChange={handleChange} />
          <input type="text" placeholder={locale("city")} name="city" required onChange={handleChange} />
          <select className="select-input" name="countryId" required onChange={handleChange}>
            <option value="">{locale("selectCountry")}</option>
            {countries.map((country) => (
              <option key={country.id} value={country.id}>
                {country.name}
              </option>
            ))}
          </select>

          {submitError && <p className="error-text">{submitError}</p>}
          {submitSuccess && <p className="success-text">{submitSuccess}</p>}

          <div className="btn-container">
            <SubmitButton isLoading={isSubmitting} color="white" />
          </div>
        </form>
      </div>
    </div>
  );
}

export default RegisterBusinessPage;
