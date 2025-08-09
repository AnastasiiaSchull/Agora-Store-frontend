import OrderFilter from '@/components/ui/OrderFilter';
import { fetchYourOrders } from '@/services/fetch-customer-orders';
import { cookies } from 'next/headers';
import { getTranslations } from 'next-intl/server';
import { PaginationWithLinks } from "@/components/ui/pagination/paginationWithLinks";
import PaginationClientSelect from "@/components/ui/pagination/paginationClientSelect";
import  YourOrdersTabs  from '@/components/pages/account/YourOrdersTabs';
import "@/styles/your-orders.css";
import "@/styles/globals.css";
import decryptData from "@/services/session";
import api from "@/utils/axios";
import { CustomerOrder } from "@/types/account";

type YourOrdersSearchParams = {
    months?: string;
    page?: string;
    pageSize?: string;
    tab?: 'orders' | 'returns';
};

export default async function YourOrders(props: {
    searchParams: YourOrdersSearchParams
}) {
    const locale = await getTranslations('YourOrders');
    const cookieStore = await cookies();
    const id = cookieStore.get('id')?.value ?? "";
    const searchParams = props.searchParams;
    // Парсим значение months из query, если есть
    const months = searchParams?.months ? parseInt(searchParams.months) : undefined;
    const userId = (await decryptData(id)) ?? "";
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
    const url = new URL(`/api/order/get-orders-by-customer/${userId}`, baseUrl);
    if (months) {
        url.searchParams.append("months", months.toString());
    }
    let orders: CustomerOrder[];
    const response = await api.get(url.toString(), {
        withCredentials: true
    });
    orders = response.data;


    const page = parseInt(searchParams?.page || "1");
    const pageSize = parseInt(searchParams?.pageSize || "10");

    const tab = searchParams?.tab ?? 'orders';

    const filteredOrders = orders.filter(order =>
        tab === 'orders'
            ? !['Refunded', 'PartialRefunded', 'RefundRequested'].includes(order.status)
            : ['Refunded', 'PartialRefunded', 'RefundRequested'].includes(order.status)
    );

    const totalCount = filteredOrders.length;
    const paginatedOrders = filteredOrders.slice((page - 1) * pageSize, page * pageSize);


    return (
        <div>
            <hr />
            <h1 className="page-title pading-order">{locale("YOUR ORDERS")}</h1>
            <div className={"pagination-select"}>
                <PaginationClientSelect
                    page={page}
                    pageSize={pageSize}
                    totalCount={totalCount}
                />
            </div>
            <div className="filtration-div">
                <span>{orders.length} {locale("orders placed in")}</span>
                <OrderFilter currentValue={searchParams?.months} />
            </div>

            <YourOrdersTabs orders={paginatedOrders} id={userId} />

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


