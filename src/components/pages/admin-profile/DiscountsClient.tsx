"use client";

import React from "react";
import { useTranslations } from "next-intl";
import Swal from "sweetalert2";
import { useRouter, usePathname } from "next/navigation";
import { Discount } from "@/types/admin-profile";
import api from "@/utils/axios";

interface DiscountsClientProps {
  discounts: Discount[];
}

export default function DiscountsClient({ discounts }: DiscountsClientProps) {
  const t = useTranslations("AdminPanel");
  const pathname = usePathname();
  const currentLocale = pathname.split("/")[1];
  const router = useRouter();

  const handleEdit = (id: number) => {
    router.push(`/${currentLocale}/admin-profile/discounts/update/${id}`);
  };

   const discountTypeMap: Record<number, string> = {
      0: "Seasonal",
      1: "Prime",
      2: "Black Friday",
      3: "Other",
    };

  const handleDelete = async (id: number) => {
    const confirmed = await Swal.fire({
      title: t("deleteConfirmTitle"),
      text: t("deleteConfirmText"),
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: t("deleteConfirmYes"),
      cancelButtonText: t("deleteConfirmCancel"),
    });

        if (confirmed.isConfirmed) {
            try {
                const response = await api.delete(`/api/discount/${id}`);
                let isSuccess = false;
                if (response.status !== 200) {
                    throw new Error("Failed to delete discount");
                }
                isSuccess = true;
                if (isSuccess) {
                    await Swal.fire(t("deletedTitle"), t("deletedText"), "success");
                    window.location.reload();
                } else {
                    Swal.fire(t("deleteErrorTitle"), t("deleteError"), "error");
                }
            } catch (error) {
                console.error(error);
                Swal.fire(t("deleteErrorTitle"), t("deleteError"), "error");
            }
        }
    };

  return (
    <div className="discount-table-wrapper">
      <table className="discount-table">
        <thead>
          <tr>
            <th>{t("discountName")}</th>
            <th>%</th>
            <th>{t("discountType")}</th>
            <th>{t("appliesTo")}</th>
            <th>{t("startDate")}</th>
            <th>{t("endDate")}</th>
            <th>{t("actions")}</th>
          </tr>
        </thead>
        <tbody>
          {discounts.map((discount) => (
            <tr key={discount.id}>
              <td>{discount.name}</td>
              <td>{discount.percentage}%</td>
              <td>{discountTypeMap[discount.type] ?? "Promo"}</td>

              {/* <td>{discount.products?.[0]?.name || "-"}</td> */}
              <td>
  {discount.allProducts ? (
    "All products"
  ) : (
    <>
      {discount.brands?.length ? (
        <div>Brands: {discount.brands.map((b) => b.name).join(", ")}</div>
      ) : null}
      {discount.categories?.length ? (
        <div>Categories: {discount.categories.map((c) => c.name).join(", ")}</div>
      ) : null}
      {discount.subcategories?.length ? (
        <div>Subcategories: {discount.subcategories.map((s) => s.name).join(", ")}</div>
      ) : null}
      {discount.products?.length ? (
        <div>Products: {discount.products.map((p) => p.name).join(", ")}</div>
      ) : null}
    </>
  )}
</td>

              <td>{discount.startDate}</td>
              <td>{discount.endDate}</td>
              <td>
                <div className="discount-actions-wrapper">
                  <button
                    className="discount-btn"
                    onClick={() => handleEdit(discount.id)}
                  >
                    {t("editButton")}
                  </button>
                  <button
                    className="discount-btn"
                    onClick={() => handleDelete(discount.id)}
                  >
                    {t("deleteButton")}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
