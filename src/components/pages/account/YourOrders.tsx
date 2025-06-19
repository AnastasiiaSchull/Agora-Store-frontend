import YourOrderItem from './YourOrdersItem';
import OrderFilter from '@/components/ui/OrderFilter';
import {fetchYourOrders} from '@/services/fetch-customer-orders';
import {cookies} from 'next/headers';
import {getTranslations} from 'next-intl/server';
import {PaginationWithLinks} from "@/components/ui/pagination/paginationWithLinks";
import PaginationClientSelect from "@/components/ui/pagination/paginationClientSelect"
import "@/styles/your-orders.css";
import decryptData from "@/services/session";

// type Props = {
//   searchParams: {
//     months?: string;
//     page?: string;
//     pageSize?: string;
//   };
// };


// type PageProps = Promise<{
//     months?: string;
//     page?: string;
//     pageSize?: string;
// }>;
// export default async function YourOrders(props: {
//     searchParams: PageProps,
// }) {
type YourOrdersSearchParams = {
    months?: string;
    page?: string;
    pageSize?: string;
};

export default async function YourOrders(props: {
    searchParams: YourOrdersSearchParams
}) {
    const locale = await getTranslations('YourOrders');
    const cookieStore = await cookies();
    const id = cookieStore.get('id')?.value ?? "";
    const searchParams =  props.searchParams;
    // Парсим значение months из query, если есть
    const months = searchParams?.months ? parseInt(searchParams.months) : undefined;

    const orders = await fetchYourOrders(id, months);
    const userId = (await decryptData(id)) ?? "";

    const page = parseInt(searchParams?.page || "1");
    const pageSize = parseInt(searchParams?.pageSize || "10");

    const totalCount = orders.length;
    const paginatedOrders = orders.slice((page - 1) * pageSize, page * pageSize);


    return (
        <div>
            <hr/>
            <div className="page-title pading-order">{locale("YOUR ORDERS")}</div>
            <div className={"pagination-select"}>
                <PaginationClientSelect
                    page={page}
                    pageSize={pageSize}
                    totalCount={totalCount}
                />
            </div>
            <div className="filtration-div">
                <span>{orders.length} {locale("orders placed in")}</span>
                <OrderFilter currentValue={searchParams?.months}/>
            </div>

            <div className="orders-container">
                {paginatedOrders.length > 0 ? (
                    paginatedOrders.map((order, index) => (
                        <YourOrderItem key={index} order={order} id={userId}/>
                    ))
                ) : (
                    <p>{locale("No orders found")}.</p>
                )}
            </div>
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
    );
}


