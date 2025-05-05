"use client";

import "@/styles/auth.css";
import { useTranslations } from "next-intl";

function CustomerButton() {
    const locale = useTranslations("Auth");

    return (
        <div>
            <input
                type="submit"
                name="customer"
                className="customer-btn"
                value={locale("customer")}

            />
        </div>
    );
}

export default CustomerButton;
