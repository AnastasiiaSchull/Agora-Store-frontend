import {getTranslations} from "next-intl/server";
import CheckoutSummary from "@/components/pages/checkout/CheckoutSummary";
import "@/styles/checkout.css";
import decryptData from "@/services/session";
import {fetchUserProfile} from "@/services/user";
import {cookies} from "next/headers";
import AddressComponent from "@/components/pages/checkout/Address";
import ProductItemsToBuy from "@/components/pages/checkout/ProductItemsToBuy";
import {Cart, ProductForBasket, ProductForCheckout} from "@/types/account";
import {GetProductsByIds, GetProductsByIdsForCheckout} from "@/services/products";
import SubmitButton from "@/components/pages/checkout/SubmitButton";
import GiftCardCodeForm from "@/components/pages/checkout/GiftCardCodeForm";
import api from "@/utils/axios";

interface Props {
    data: string;
}

async function CheckoutConfirmServer(props: { searchParams: Props }) {
    const t = await getTranslations("Checkout");
    const cookieStore = await cookies();
    const id = cookieStore.get('userId')?.value ?? "";
    const customerId = cookieStore.get('id')?.value ?? "";
    const userId: number = Number((await decryptData(id)) ?? "");
    const customerIdNumber: number = Number((await decryptData(customerId)) ?? "");
    const response = await api.get(`/api/account/get-user/${userId}`, {
        withCredentials: true
    });
    const user = response.data;
    const raw = props.searchParams.data;

    let data: Cart[] = [];

    if (raw) {
        try {
            const cleaned = raw.startsWith("data=") ? raw.slice(5) : raw;
            data = JSON.parse(decodeURIComponent(cleaned));
        } catch (e) {
            console.error("Failed to parse data:", e);
        }
    }

    let products: ProductForCheckout[];
    const responseOfProducts = await api.post("/api/products/get-by-ids-for-checkout/", data, {
        headers: {
            "Content-Type": "application/json",
        }
    });

   products = responseOfProducts.data;

    return (
        <div>
            <h1 className={"main-title"}>{t("CHECKOUT")}</h1>
            <div className="checkout-container">

                <div className="checkout-left">
                    <div style={{marginBottom: "40px"}}>
                        <h1 className={"title"}>{t("DELIVERY ADDRESS")}</h1>
                        <AddressComponent user={user}/>
                    </div>

                    <h1 className={"title"}>{t("REVIEW ITEMS AND DELIVERY")}</h1>
                    <ProductItemsToBuy products={products} />
                    <h4 className={"title"}>GIFT CARD CODE</h4>
                    <p>only if you have one</p>
                    <GiftCardCodeForm/>
                    <SubmitButton cart={data} customerId={customerIdNumber}/>

                </div>

                <div className="checkout-right" style={{marginTop: "0"}}>
                    <CheckoutSummary/>
                </div>

            </div>
        </div>
    );
}

export default CheckoutConfirmServer;