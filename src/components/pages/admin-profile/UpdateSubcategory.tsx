import "@/styles/admin-profile.css";
import { getTranslations } from "next-intl/server";
import { GetCategories, GetSubcategory } from "@/services/admin-profile";
import SubcategoryForm from "@/components/pages/admin-profile/SubcategoryForm";
import React from "react";
import { Roboto_Condensed } from "next/font/google";
import AdminProfile from "@/components/pages/admin-profile/AdminProfile";
import api from "@/utils/axios";

const robotoCondensed = Roboto_Condensed({
  subsets: ["latin"],
  weight: ["400", "600"],
});

type Props = {
  subcategoryId: string;
};

async function UpdateSubcategory({ subcategoryId }: Props) {
  const locale = await getTranslations("AdminPanel");
  const subcategoryIdNumber = Number(subcategoryId);
  let subcategory = null;
  let categories = [];

  try {
    const [subRes, catRes] = await Promise.all([
      api.get(`/api/subcategories/${subcategoryIdNumber}`),
      api.get("/api/categories"),
    ]);
    subcategory = subRes.data;
    categories = catRes.data;
  } catch (error) {
    console.error("Ошибка при загрузке подкатегории или категорий:", error);
  }

  return (
    <div>
      <div className={"main-div"}>
        <div className="sidebar">
          <AdminProfile />
        </div>
        <div className="content-subcategory background-image">
          <h1 className={`${robotoCondensed.className}`}>
            {locale("UPDATE SUBCATEGORY")}
          </h1>
          <SubcategoryForm categories={categories} subcategory={subcategory} />
        </div>
      </div>
    </div>
  );
}

export default UpdateSubcategory;
