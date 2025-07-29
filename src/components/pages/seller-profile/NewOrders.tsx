import { Roboto_Condensed } from 'next/font/google';
import {getTranslations} from "next-intl/server";
const robotoCondensed = Roboto_Condensed({ subsets: ['latin'], weight: ['400', '600'] });
import StoreProfile from '@/components/pages/seller-profile/StoreProfile';
import { GetNewOrders } from "@/services/order";
import OrderItems from "@/components/pages/seller-profile/OrderItems";
import "@/styles/profile.css";
import "@/styles/globals.css";
import {PaginationWithLinks} from "@/components/ui/pagination/paginationWithLinks";
import PaginationClientSelect from "@/components/ui/pagination/paginationClientSelect"
import api from "@/utils/axios";
import {OrderItem} from "@/types/seller-profile";

interface Props {
    id: number;
    page: number;
    pageSize: number;
}

async function NewOrders({ id, page, pageSize }: Props) {
    const locale = await getTranslations("AdminBusiness");

    let allOrders: OrderItem[];
    const res = await api.get(`/api/order/get-new-orders/${id}`);
    allOrders = res.data;
    const totalCount = allOrders.length;

    const paginatedOrders = allOrders.slice((page - 1) * pageSize, page * pageSize);

    const transformedOrders = paginatedOrders.map((item) => ({
        id: item.id,
        date: item.date,
        quantity: item.quantity,
        priceAtMoment: item.priceAtMoment,
        status: item.status,
        productName: item.productDTO.name,

    }));

    return (
        <div className="main-div">
            <div className="left-section">
                <StoreProfile storeId={id} />
            </div>
            <div className="right-section">
                <h1 className={`${robotoCondensed.className}`}>{locale("NEW ORDERS")}</h1>

                <div className={"pagination-select"}>
                    <PaginationClientSelect
                        page={page}
                        pageSize={pageSize}
                        totalCount={totalCount}

                    />
                </div>


                <OrderItems data={transformedOrders} />
                <div className="pagination">
                    <PaginationWithLinks
                        page={page}
                        pageSize={pageSize}
                        totalCount={totalCount}
                        pageSearchParam="page"
                        pageSizeSelectOptions={{
                            pageSizeSearchParam: "pageSize",
                            pageSizeOptions: [1, 2, 20],
                        }}
                    />
                </div>

            </div>


        </div>
    );
}

export default NewOrders;
