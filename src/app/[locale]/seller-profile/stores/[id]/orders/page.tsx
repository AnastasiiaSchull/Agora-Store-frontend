import Orders from "@/components/pages/seller-profile/Orders";

type OrdersPageProps = {
    params: Promise<{ id: string }>;
    searchParams?: Promise<{
        page?: string;
        pageSize?: string;
        filterField?: string;
        filterValue?: string;
    }>;
};
export default async function OrdersPage(props: OrdersPageProps) {
    return (
        <Orders params={await props.params} searchParams={await props.searchParams} />
    );
}