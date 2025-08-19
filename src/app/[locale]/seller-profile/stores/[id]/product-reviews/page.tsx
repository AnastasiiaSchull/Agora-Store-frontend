import ProductReviewsPage from '@/components/pages/seller-profile/ProductReviewsPage';
type ProductReviewPageProps = {
    params: Promise<{ id: string }>;
    searchParams?: Promise<{
        page?: string;
        pageSize?: string;
        filterField?: string;
        filterValue?: string;
    }>;
};
export default async function ProductReviewPage(props: ProductReviewPageProps) {
    const params = await props.params;
    const searchParams = await props.searchParams;
    return (
        <ProductReviewsPage params={params} searchParams={searchParams} />
    );
}