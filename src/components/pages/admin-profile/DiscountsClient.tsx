"use client";

import React from "react";
import { useTranslations } from "next-intl";
import Swal from "sweetalert2";
import { useRouter, usePathname } from "next/navigation";
import { deleteDiscount } from "@/services/admin-profile";
import { Discount } from "@/types/admin-profile";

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
        const success = await deleteDiscount(id);
        if (success) {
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
              <td>{discount.type}</td>
              <td>{discount.products?.[0]?.name || "-"}</td>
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
