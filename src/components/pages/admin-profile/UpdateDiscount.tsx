"use client";

import "@/styles/admin-profile-discount.css";
import { fetchDiscounts } from "@/services/admin-profile";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Roboto_Condensed } from "next/font/google";
import AdminProfile from "./AdminProfile";
import DiscountForm from "./DiscountForm";
import { getDiscountById } from "@/services/admin-profile";

const robotoCondensed = Roboto_Condensed({
  subsets: ["latin"],
  weight: ["400", "600"],
});

type Props = {
  discountId: string;
};

export default function UpdateDiscount({ discountId }: Props) {
  const t = useTranslations("AdminPanel");
  const [discount, setDiscount] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDiscount = async () => {
      try {
        const data = await getDiscountById(Number(discountId));
        setDiscount(data);
      } catch (error) {
        console.error("Failed to load discount:", error);
      } finally {
        setLoading(false);
      }
    };

    loadDiscount();
  }, [discountId]);

  if (loading) return null;
  if (!discount) return <div>{t("discountNotFound")}</div>;

  return (
    <div>
      <div className="discount-main-div">
        <div className="discount-left-section">
          <AdminProfile />
        </div>
        <div className="discount-right-section">
          <h1 className=" discount-h1">{t("UPDATEDISCOUNT")}</h1>
          <DiscountForm discount={discount} />
        </div>
      </div>
    </div>
  );
}
