"use client";

import "@/styles/customer-service.css";
import { useTranslations } from "next-intl";
import { useState } from "react";
import SubmitButton from "@/components/ui/SubmitButton";
import { returnProduct } from "@/services/return-product";
import { useIsMobile } from "@/hooks/useIsMobile";
import NavbarMobile from "@/components/ui/NavbarMobile";
import Navbar from "@/components/ui/Navbar";

type Props = {
  orderItemId: string;
};

export default function ReturnProduct({ orderItemId }: Props) {
  const t = useTranslations("YourOrders");
  const isMobile = useIsMobile();

  const [formData, setFormData] = useState({
    message: "",
    photo: null as File | null
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData(prev => ({ ...prev, photo: file }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");
    setSubmitSuccess("");

    try {
      const form = new FormData();
      form.append("idItem", orderItemId);
      form.append("message", formData.message);
      if (formData.photo) {
        form.append("photo", formData.photo);
      }

      const message = await returnProduct(form);
      setSubmitSuccess(message);
      setFormData({ message: "", photo: null });
    } catch (error: any) {
      setSubmitError(error.message || "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {isMobile ? <NavbarMobile /> : <Navbar />}
      <div className="page-title">
        {t("returnProductTitle")}
      </div>
      <form className="feedback-form" onSubmit={handleSubmit}>
        <textarea
          name="message"
          placeholder={t("returnReason")}
          value={formData.message}
          onChange={handleChange}
          rows={8}
          required
        />
        <input
          type="file"
          name="photo"
          accept="image/*"
          onChange={handleFileChange}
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
