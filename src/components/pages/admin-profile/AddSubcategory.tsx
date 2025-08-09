import "@/styles/admin-profile.css";
import { Roboto_Condensed } from "next/font/google";
import { getTranslations } from "next-intl/server";
import SubmitButton from "@/components/ui/SubmitButton";
import React from "react";
import StoreProfile from "@/components/pages/seller-profile/StoreProfile";
import { GetCategories } from "@/services/admin-profile";
import SubcategoryForm from "@/components/pages/admin-profile/SubcategoryForm";
import AdminProfile from "@/components/pages/admin-profile/AdminProfile";
import api from "@/utils/axios";

const robotoCondensed = Roboto_Condensed({
  subsets: ["latin"],
  weight: ["400", "600"],
});
async function AddSubcategory() {
  const locale = await getTranslations("AdminPanel");
  const response = await api.get("/api/categories");
  const categories = response.data;
  return (
    <div>
      <div className="page-container">
        <div className="sidebar2">
          <AdminProfile />
        </div>
        <div className="background-image admin-content">
          <h1 className={`${robotoCondensed.className}`}>
            {locale("ADD SUBCATEGORY")}
          </h1>
          <SubcategoryForm categories={categories} subcategory={null} />
        </div>
      </div>
    </div>
  );
}
export default AddSubcategory;
