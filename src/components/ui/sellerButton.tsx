"use client";

import "@/styles/auth.css";
import { useTranslations } from "next-intl";

function SellerButton() {
    const locale = useTranslations("Auth");

    return (
        <div>
            <input
                type="submit"
                name="seller"
                className="seller-btn"
                value={locale("seller")}

            />
        </div>
    );
}

export default SellerButton;
