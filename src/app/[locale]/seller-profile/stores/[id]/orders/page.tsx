import Orders from "@/components/pages/seller-profile/Orders";

export default async function OrdersPage({
                                             searchParams,
                                             params,
                                         }: {
    params: { id: string };
    searchParams?: {
        page?: string;
        pageSize?: string;
        filterField?: string;
        filterValue?: string;
    };
}) {
    return (
        <Orders params={params} searchParams={searchParams} />
    );
}