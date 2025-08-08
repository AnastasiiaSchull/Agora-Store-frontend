'use client';

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import "@/styles/your-orders.css";
import "@/styles/globals.css";
import SubmitButton from "@/components/ui/SubmitButton";
import { useIsMobile } from "@/hooks/useIsMobile";
import NavbarMobile from "@/components/ui/NavbarMobile";
import Navbar from "@/components/ui/Navbar";
import api from "@/utils/axios";

export default function YourProductReview() {
  const locale = useTranslations("YourOrders");
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = pathname.split("/")[1];
  const searchParams = useSearchParams();
  const isMobile = useIsMobile();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const userId = searchParams.get("userId");
  const productId = searchParams.get("productId");
  const productImage = searchParams.get("productImage");
  const productName = searchParams.get("productName");
  const productDescription = searchParams.get("productDescription");

  const [rating, setRating] = useState<number>(0);
  const [hovered, setHovered] = useState<number>(0);
  const [comment, setComment] = useState<string>('');

  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    setSubmitSuccess("");

    if (!userId || !productId || !rating || !comment.trim()) {
      setSubmitError(locale("fillAllFields") || "Please fill in all fields.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await api.post(`/api/product-reviews/${productId}/review`,{
        customerId: Number(userId),
        productId,
        rating,
        comment
      }, {
        headers: { "Content-Type": "application/json" }
      });

      if (res.status !== 200) throw new Error("Failed to submit review");

      setSubmitSuccess(locale("reviewSubmitted") || "Review submitted successfully!");
      setComment('');
      setRating(0);
      setTimeout(() => {
        router.push(`/${currentLocale}/account/orders`);
      }, 2000);
    } catch (err: any) {
      setSubmitError(locale("reviewSubmitError") + ": " + err.message || "Error submitting review.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isMobile === null) return null;

  return (
    <div>
      {isMobile ? <NavbarMobile /> : <Navbar />}
      <div className="page-title margin-product">{locale("HowWasTheItem")}</div>
      <div className="product-info-rew margin-product">
        <div className="product-image-wrapper">
          <img src={productImage || ""} alt={productName || ""} className="your-orders-product-image" />
        </div>
        <div className="product-text-rew">
          <a href="#" className="product-title rew">
            {productName} — {productDescription}
          </a>
        </div>
      </div>
      <div className="center">
      <form className="add-reviev-form" onSubmit={handleSubmit}>
        <div style={{ margin: '12px 0' }}>
          <div style={{ fontSize: 45 }}>
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                style={{
                  cursor: 'pointer',
                  color: star <= (hovered || rating) ? '#FFD700' : '#CCC',
                }}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHovered(star)}
                onMouseLeave={() => setHovered(0)}
              >
                ★
              </span>
            ))}
          </div>
        </div>

        <div>
          <textarea
            id="comment"
            rows={6}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder={locale("writeReview")}
            required
          />
        </div>

        {submitError && <p className="error-text">{submitError}</p>}
        {submitSuccess && <p className="success-text">{submitSuccess}</p>}
        <br />
        <div>
          <SubmitButton isLoading={isSubmitting} color="white" />
        </div>
      </form>
      </div>
    </div>
  );
}
