
import NewOrders from "@/components/pages/seller-profile/NewOrders";


export default  function NewOrdersPage({
                                                searchParams,
                                                params,
                                            }: {
    params: { id: string };
    searchParams?: { page?: string; pageSize?: string };
}) {
    const page = parseInt( searchParams?.page || "1");
    const pageSize = parseInt( searchParams?.pageSize || "10");


    return <NewOrders id={parseInt( params.id)} page={page} pageSize={pageSize}/>;
}

