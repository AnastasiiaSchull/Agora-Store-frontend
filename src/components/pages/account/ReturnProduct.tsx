"use client";

import "@/styles/customer-service.css";
import "@/styles/return-product.css";
import "@/styles/globals.css";
import { useTranslations } from "next-intl";
import { useState, useEffect } from "react";
import SubmitButton from "@/components/ui/SubmitButton";
import { returnProduct } from "@/services/return-product";
import { useIsMobile } from "@/hooks/useIsMobile";
import NavbarMobile from "@/components/ui/NavbarMobile";
import Navbar from "@/components/ui/Navbar";
import { useRouter, usePathname } from "next/navigation";
import api from "@/utils/axios";

type Props = {
  orderItemId: string;
};

export default function ReturnProduct({ orderItemId }: Props) {
  const t = useTranslations("YourOrders");
  const l = useTranslations("AdminBusiness");
  const isMobile = useIsMobile();
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = pathname.split("/")[1];

  const [formData, setFormData] = useState({
    message: "",
    photo: null as File | null,
  });

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      setSubmitError(t("onlyImages"));
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setSubmitError(t("max5mb"));
      return;
    }

    setFormData((prev) => ({ ...prev, photo: file }));
    setImagePreview(URL.createObjectURL(file));
    setSubmitError("");
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const removeImage = () => {
    setFormData((prev) => ({ ...prev, photo: null }));
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
      setImagePreview(null);
    }
  };

  useEffect(() => {
    return () => {
      if (imagePreview) URL.revokeObjectURL(imagePreview);
    };
  }, [imagePreview]);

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

      const response = await api.post("/api/return", form);

      const successMessage =
        response.data?.message || "Your return request has been submitted.";
      setSubmitSuccess(successMessage);

      setFormData({ message: "", photo: null });
      setImagePreview(null);

      setTimeout(() => {
        router.push(`/${currentLocale}/account/orders`);
      }, 2000);
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error.message ||
        t("generic");
      setSubmitError(errorMessage);     
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {isMobile ? <NavbarMobile /> : <Navbar />}
      <div className="customer-service-page-title">{t("returnProductTitle")}</div>

      <form className="feedback-form" onSubmit={handleSubmit}>
        <textarea
          name="message"
          placeholder={t("returnReason")}
          value={formData.message}
          onChange={handleChange}
          rows={8}
          required
        />

        <div
          className={`dropzone ${isDragOver ? "drag-over" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className={`image-preview-container ${imagePreview ? "has-images" : ""}`}>
            {imagePreview ? (
              <div className="preview-wrapper">
                <img src={imagePreview} alt="preview" className="image-preview" />
                <button type="button" className="delete-button" onClick={removeImage}>
                  ×
                </button>
              </div>
            ) : (
              <label htmlFor="photo" className="upload-label">
                <span style={{ color: "#0000EE" }}>{l("clickToUpload")}</span>
                <span style={{ color: "#000" }}>&nbsp;{l("dragAndDrop")}</span>
                <br />
                <small>{l("supports")}</small>
                <input
                  type="file"
                  id="photo"
                  name="photo"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={handleFileChange}
                />
              </label>
            )}
          </div>
        </div>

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
