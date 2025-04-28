import { Roboto_Condensed } from 'next/font/google';
import {getTranslations} from "next-intl/server";
const robotoCondensed = Roboto_Condensed({ subsets: ['latin'], weight: ['400', '600'] });
import StoreProfile from '@/components/pages/seller-profile/StoreProfile';
import {GetNewOrders, GetOrders} from "@/services/order";
import OrderItems from "@/components/pages/seller-profile/OrderItems";
import "@/styles/profile.css";
import {PaginationWithLinks} from "@/components/ui/pagination/paginationWithLinks";
import PaginationClientSelect from "@/components/ui/pagination/paginationClientSelect"
import ProductReviewsClientPart from "@/components/pages/seller-profile/ProductReviewsClientPart";
import ExportOrdersPart from "@/components/pages/seller-profile/ExportOrdersPart";

interface Props {
    id: number;
    page: number;
    pageSize: number;
}

async function Orders({ id, page, pageSize }: Props) {
    const locale = await getTranslations("AdminBusiness");

    const orders = await GetOrders(id);
    const totalCount = orders.length;

    const paginatedOrders = orders.slice((page - 1) * pageSize, page * pageSize);

    const transformedOrders = paginatedOrders.map((item) => ({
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
                <h1 className={`${robotoCondensed.className}`}>{locale("ORDERS")}</h1>

                <div className={"export-button"}>
                    <ExportOrdersPart
                        data={transformedOrders}
                        fileName="orders.xlsx"
                        label="EXPORT"
                    />
                </div>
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

export default Orders;
