import ProductReviewsPage from '@/components/pages/seller-profile/ProductReviewsPage';


export default function ProductReviewPage({
  searchParams,
  params,
}: {
  params: { id: string };
  searchParams?: { page?: string; pageSize?: string };
}) {
  const storeId = Number(params.id);
  const page = Number(searchParams?.page) || 1;
  const pageSize = Number(searchParams?.pageSize) || 10;

  if (isNaN(storeId)) {
    return <div>❌ Неверный storeId в URL.</div>;
  }

  return <ProductReviewsPage storeId={storeId} page={page} pageSize={pageSize} />;
}