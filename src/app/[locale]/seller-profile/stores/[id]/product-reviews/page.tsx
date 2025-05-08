import ProductReviewsPage from '@/components/pages/seller-profile/ProductReviewsPage';

export default async function ProductReviewPage({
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
        <ProductReviewsPage params={params} searchParams={searchParams} />
    );
}