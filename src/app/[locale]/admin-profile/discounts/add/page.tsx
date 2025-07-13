import "@/styles/profile.css";
import "@/styles/admin-profile.css";
import { Roboto_Condensed } from "next/font/google";
import { getTranslations } from "next-intl/server";
import SubmitButton from "@/components/ui/SubmitButton";
import React from "react";
import AdminProfile from "@/components/pages/admin-profile/AdminProfile";
import DiscountForm from "@/components/pages/admin-profile/DiscountForm";
import "@/styles/admin-profile-discount.css";

const robotoCondensed = Roboto_Condensed({ subsets: ["latin"], weight: ["400", "600"] });

async function AddDiscountPage() {
    const locale = await getTranslations("AdminPanel");

    return (
        <div>
            <div className="main-div">
                <div className="left-section">
                    <AdminProfile />
                </div>
                <div className="right-section">
                    <h1 className={`${robotoCondensed.className}`}>{locale("ADDDISCOUNT")}</h1>
                    <DiscountForm />
                </div>
            </div>
        </div>
    );
}

export default AddDiscountPage;
