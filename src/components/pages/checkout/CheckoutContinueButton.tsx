"use client"
import "@/styles/checkout.css";
import {usePathname, useRouter} from "next/navigation";
import {useTranslations} from "next-intl";


function CheckoutContinueButton() {
    const t = useTranslations("Checkout");
    const router = useRouter();
    const pathname = usePathname();

    const currentLocale = pathname.split("/")[1];

    const handleClick = () => {
        const data = sessionStorage.getItem("checkoutProducts")
        if (data !== null && data !== undefined)
            router.push(`/${currentLocale}/checkout/confirm?data=data=${encodeURIComponent(data)}`);
    }
    return (

        <button className="btn" onClick={handleClick}>{t("CONTINUE")}</button>


    );
}

export default CheckoutContinueButton;