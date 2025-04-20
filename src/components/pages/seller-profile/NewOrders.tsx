import { cookies } from 'next/headers';
import decryptData from "@/services/session"
import { Roboto_Condensed } from 'next/font/google';
import {getTranslations} from "next-intl/server";
const robotoCondensed = Roboto_Condensed({ subsets: ['latin'], weight: ['400', '600'] });
import SellerProfile from '@/components/pages/seller-profile/SellerProfile';
import { GetNewOrders } from "@/services/order";
import OrderItems from "@/components/pages/seller-profile/OrderItems";
import "@/styles/profile.css";
interface Props {
    id: number;
}

async function NewOrders ( { id }: Props) {
    const locale = await getTranslations("AdminBusiness");

    const newOrders = await GetNewOrders(id);
    const transformednewOrders = newOrders.map((item) => ({
        date: item.date,
        name: item.name,
        quantity: item.quantity,
        priceAtMoment: item.priceAtMoment,
        status: item.status,
        productDTO: {
            name: item.productDTO.name
        }
    }));

    return (
        <div>
          <div className="main-div">
          <div className="left-section"><SellerProfile/></div>
              {/*replace with new menu*/}
            <div className="right-section">
              <h1 className={`${robotoCondensed.className}`}>{locale("NEW ORDERS")}</h1>
                <OrderItems data={transformednewOrders}/>
              
            </div>
          </div>
        </div>
      );
}


export default NewOrders;