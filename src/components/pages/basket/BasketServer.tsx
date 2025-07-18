import "@/styles/your-orders.css";
import "@/styles/basket.css"
import { cookies as getCookies} from 'next/headers';
import {GetProductsByIds} from '@/services/products'
import ProductCards from "@/components/pages/basket/ProductCards";
import {getTranslations}  from "next-intl/server";
import type { Product } from "@/types/product";
import { ProductForBasket } from "@/types/account";

async function BasketServer(){
    const t = await getTranslations("Basket");
    const cookies = await getCookies();
    const basket = cookies.get("basket");
    const raw = basket?.value ?? "[]";
    let IDs: number[];
    IDs = JSON.parse(raw);
    let products: ProductForBasket[];
    if(IDs.length > 0){
         products = await GetProductsByIds(IDs);

    }
    else{
        products = [];
    }

    return (
        <div  className={"main-div"}>
            <div className="page-title padding-title">{t("SHOPPING BASKET")}</div>
            <ProductCards products={products}></ProductCards>
        </div>
    );
}
export default BasketServer;