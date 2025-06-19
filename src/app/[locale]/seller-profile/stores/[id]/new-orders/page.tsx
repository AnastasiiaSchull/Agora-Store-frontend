
import NewOrders from "@/components/pages/seller-profile/NewOrders";

type NewOrdersPageProps = {
    params: Promise<{ id: string }>;
    searchParams?: Promise<{
        page?: string;
        pageSize?: string;
    }>;
};
export default async function NewOrdersPage(props: NewOrdersPageProps) {
    const params = await props.params;
    const searchParams = await props.searchParams;
    const page = parseInt( searchParams?.page || "1");
    const pageSize = parseInt( searchParams?.pageSize || "10");


    return <NewOrders id={parseInt( params.id)} page={page} pageSize={pageSize}/>;
}

