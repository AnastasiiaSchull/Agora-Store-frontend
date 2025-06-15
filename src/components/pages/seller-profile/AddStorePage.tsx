"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Roboto_Condensed } from "next/font/google";
import { useTranslations } from "next-intl";
import "@/styles/profile.css";
import "@/styles/menu-profile.css";
import "@/styles/add-store.css";
import SellerProfile from "@/components/pages/seller-profile/SellerProfile";
import SubmitButton from "@/components/ui/SubmitButton";
import { useState } from "react";
import Swal from "sweetalert2";

const robotoCondensed = Roboto_Condensed({ subsets: ["latin"], weight: ["400", "600"] });

export default function AddStorePage() {
  const locale = useTranslations("AdminBusiness");
  const searchParams = useSearchParams();
  const sellerId = searchParams.get("sellerId");

  if (!sellerId) {
    return <div>Error: sellerId absent</div>;
  }

  return <AddStoreForm sellerId={sellerId} locale={locale} />;
}

function AddStoreForm({ sellerId, locale }: { sellerId: string; locale: any }) {
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = pathname.split("/")[1];
  const [formData, setFormData] = useState({
    Name: "",
    Description: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange: React.ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement> = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const payload = {
        Name: formData.Name,
        Description: formData.Description,
        SellerId: parseInt(sellerId),
      };

      const res = await fetch("http://localhost:5193/api/stores", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        console.error("Server error:", data);
        throw new Error(data.message || "Unknown error");
      }

      const newStoreId = data.storeId;

      await Swal.fire({
        title: locale("storeAddedSuccess"),
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });

      setFormData({ Name: "", Description: "" });

      router.push(`/${currentLocale}/seller-profile/stores/${newStoreId}`);
    } catch (err: any) {
      console.error("Submit error:", err);
      await Swal.fire({
        title: locale("storeAddFailed"),
        text: err.message,
        icon: "error",
        confirmButtonText: "OK",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="main-div">
      <div className="left-section">
        <SellerProfile sellerId={sellerId} />
      </div>
      <div className="right-section">
        <div className="add-store-form">
          <div className={`${robotoCondensed.className} page-title-addstore`}>
            {locale("addStore")}
          </div>
          <h2 className="form-section-title">{locale("basicInfo")}</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="Name"
              placeholder={locale("storeName")}
              value={formData.Name}
              onChange={handleChange}
              required
            />
            <textarea
              name="Description"
              placeholder={locale("storeDescription")}
              value={formData.Description}
              onChange={handleChange}
              rows={8}
              required
            />
            <br />
            <div>
              <SubmitButton isLoading={isSubmitting} color="white" />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
