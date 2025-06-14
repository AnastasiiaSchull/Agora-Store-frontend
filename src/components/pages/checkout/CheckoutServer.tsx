import {getTranslations} from "next-intl/server";
import "@/styles/checkout.css";
import Image from "next/image";
import Addresses from "@/components/pages/checkout/Addresses";
import {GetUserAddresses} from "@/services/checkout";
import {cookies} from "next/headers";
import decryptData from "@/services/session";
import {fetchUserProfile} from "@/services/user";
import AddCardPanel from "@/components/pages/checkout/AddCardPanel";
import CheckoutSummary from "@/components/pages/checkout/CheckoutSummary";

async function CheckoutServer() {
    const t = await getTranslations("Basket");
    const cookieStore = await cookies();
    const id = cookieStore.get('userId')?.value ?? "";
    const userId:number = Number((await decryptData(id)) ?? "");
    const addresses = await GetUserAddresses(userId);
    const user = await fetchUserProfile(userId.toString());

    return (
        <div >
            <h1 className={"main-title"}>CHECKOUT</h1>
            <div className="checkout-container">

                <div className="checkout-left">
                    <h1 className={"title"}>DELIVERY ADDRESSES</h1>
                    <Addresses addresses={addresses} user={user}/>

                    <h1 className={"title"}>PAYMENT METHODS</h1>
                    <AddCardPanel/>
                </div>

                <div className="checkout-right">
                   <CheckoutSummary/>
                </div>
            </div>

        </div>
    );
}

export default CheckoutServer;