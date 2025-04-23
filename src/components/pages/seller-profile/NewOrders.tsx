import { Roboto_Condensed } from 'next/font/google';
import {getTranslations} from "next-intl/server";
const robotoCondensed = Roboto_Condensed({ subsets: ['latin'], weight: ['400', '600'] });
import SellerProfile from '@/components/pages/seller-profile/SellerProfile';
import { GetNewOrders } from "@/services/order";
import OrderItems from "@/components/pages/seller-profile/OrderItems";
import "@/styles/profile.css";
import {PaginationWithLinks} from "@/components/ui/pagination/paginationWithLinks";
import PaginationClientSelect from "@/components/ui/pagination/paginationClientSelect"

interface Props {
    id: number;
    page: number;
    pageSize: number;
}

async function NewOrders({ id, page, pageSize }: Props) {
    const locale = await getTranslations("AdminBusiness");

    const allOrders = await GetNewOrders(id);
    const totalCount = allOrders.length;

    const paginatedOrders = allOrders.slice((page - 1) * pageSize, page * pageSize);

    const transformedOrders = paginatedOrders.map((item) => ({
        date: item.date,
        name: item.name,
        quantity: item.quantity,
        priceAtMoment: item.priceAtMoment,
        status: item.status,
        productDTO: {
            name: item.productDTO.name,
        },
    }));

    return (
        <div className="main-div">
            <div className="left-section">
                <SellerProfile sellerId={"1"}/>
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
