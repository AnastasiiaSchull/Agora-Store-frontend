"use client";

import "@/styles/customer-service.css";
import "@/styles/globals.css";
import { useTranslations } from "next-intl";
import { useState } from "react";
import SubmitButton from "@/components/ui/SubmitButton";
import { sendFeedback } from "@/services/customer-service";
import api from "@/utils/axios";

export default function CustomerService() {
  const t = useTranslations("CustomerService");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name.toLowerCase()]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");
    setSubmitSuccess("");

    try {
      const response = await api.post("/api/feedback", formData, {
        headers: {
          "Content-Type": "application/json",
        }
      });
      setSubmitSuccess(response.data?.message || "Feedback sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    } catch (error: any) {
      setSubmitError(error?.response?.data?.message || error.message || "An error occurred");      
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="customer-service-container">
      <div className="customer-service-page-title">
        {t("How can we help you")}
      </div>
      <form className="feedback-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder={t("yourName")}
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder={t("Email")}
          value={formData.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder={t("yourQuestion")}
          value={formData.message}
          onChange={handleChange}
          rows={8}
          required
        />
        {submitError && <p className="error-text">{submitError}</p>}
        {submitSuccess && <p className="success-text">{submitSuccess}</p>}
        <br />
        <div>
          <SubmitButton isLoading={isSubmitting} color="white" />
        </div>
      </form>
    </div>
  );
}

