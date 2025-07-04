import "@/styles/profile.css";
import "@/styles/admin-profile.css";
import {getTranslations} from "next-intl/server";
import {GetCategories, GetSubcategory} from "@/services/admin-profile";
import SubcategoryForm from "@/components/pages/admin-profile/SubcategoryForm";
import React from "react";
import {Roboto_Condensed} from "next/font/google";
import AdminProfile from "@/components/pages/admin-profile/AdminProfile";

const robotoCondensed = Roboto_Condensed({subsets: ['latin'], weight: ['400', '600']});

type Props = {
    subcategoryId: string;
}

async function UpdateSubcategory({subcategoryId}: Props) {
    const locale = await getTranslations("AdminPanel");
    const subcategoryIdNumber = Number(subcategoryId);
    const subcategory = await GetSubcategory(subcategoryIdNumber);
    const categories = await GetCategories();
    return (
        <div>
            <div className={"main-div"}>
                <div className="left-section">

                    <AdminProfile/>


                </div>
                <div className="right-section background-image">
                    <h1 className={`${robotoCondensed.className}`}>{locale("UPDATE SUBCATEGORY")}</h1>
                    <SubcategoryForm categories={categories} subcategory={subcategory}/>
                </div>
            </div>
        </div>
    );
}

export default UpdateSubcategory;