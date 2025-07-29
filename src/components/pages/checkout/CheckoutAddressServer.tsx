import {getTranslations} from "next-intl/server";
import "@/styles/checkout.css";
import Addresses from "@/components/pages/checkout/Addresses";
import {GetUserAddresses} from "@/services/checkout";
import {cookies} from "next/headers";
import decryptData from "@/services/session";
import {fetchUserProfile} from "@/services/user";
import CheckoutSummary from "@/components/pages/checkout/CheckoutSummary";
import CheckoutContinueButton from "@/components/pages/checkout/CheckoutContinueButton";
import api from "@/utils/axios";

export default async function CheckoutAddressServer() {
    const t = await getTranslations("Checkout");
    const cookieStore = await cookies();
    const id = cookieStore.get('userId')?.value ?? "";
    const userId:number = Number((await decryptData(id)) ?? "");
    const response = await api.get(`/api/addresses/user/${userId}`);
    if (response.status !== 200) {
        throw new Error("Failed to fetch");
    }
    const addresses = response.data;
    const user = await fetchUserProfile(userId.toString());
    return (
        <div >
            <h1 className={"main-title"}>CHECKOUT</h1>
            <div className="checkout-container">

                <div className="checkout-left">
                    <h1 className={"title"}>{t("DELIVERY ADDRESSES")}</h1>
                    <Addresses addresses={addresses} user={user}/>
                    <CheckoutContinueButton/>
                </div>

                <div className="checkout-right">
                   <CheckoutSummary/>

                </div>

            </div>

        </div>
    );
}