import "@/styles/your-orders.css";
import "@/styles/basket.css"
import "@/styles/globals.css";
import { cookies as getCookies} from 'next/headers';
import ProductCards from "@/components/pages/basket/ProductCards";
import {getTranslations}  from "next-intl/server";
import { ProductForBasket } from "@/types/account";
import api from "@/utils/axios";

async function BasketServer(){
    const t = await getTranslations("Basket");
    const cookies = await getCookies();
    const basket = cookies.get("basket");
    const raw = basket?.value ?? "[]";
    let IDs: number[];
    IDs = JSON.parse(raw);
    let products: ProductForBasket[];
    if(IDs.length > 0){
         const response = await api.post("/api/products/get-by-ids", IDs, {
             headers: {
                 "Content-Type": "application/json"
             }
         });
        products = response.data;
    }
    else{
        products = [];
    }

    return (
        <div  className={"basket-main-div"}>
            <div className={"products-container page-title "}>{t("SHOPPING BASKET")}</div>
            <ProductCards products={products}></ProductCards>
        </div>
    );
}
export default BasketServer;