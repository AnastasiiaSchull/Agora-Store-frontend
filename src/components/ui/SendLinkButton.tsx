"use client";

import "@/styles/auth.css";
import { useTranslations } from "next-intl";



function SendLinkButton() {
    const locale = useTranslations("Auth");

    return (
        <div>
            <input
                type="submit"
                name="submit"
                className="submit-btn"
                value={locale("SendLink")}

            />
        </div>
    );
}

export default SendLinkButton;
