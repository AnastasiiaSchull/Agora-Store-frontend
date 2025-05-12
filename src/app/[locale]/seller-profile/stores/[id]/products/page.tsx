import AllProducts from "@/components/pages/seller-profile/AllProducts";

export default async function ProductsPage({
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
        <AllProducts params={params} searchParams={searchParams} />
    );
}