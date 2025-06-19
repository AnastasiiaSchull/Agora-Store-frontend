import AllProducts from "@/components/pages/seller-profile/AllProducts";

type ProductsPageProps = {
    params: Promise<{ id: string }>;
    searchParams?: Promise<{
        page?: string;
        pageSize?: string;
        filterField?: string;
        filterValue?: string;
    }>;
};

export default async function ProductsPage(props: ProductsPageProps) {
    const params = await props.params;
    const searchParams = await props.searchParams;
    return (
        <AllProducts params={params} searchParams={searchParams} />
    );
}