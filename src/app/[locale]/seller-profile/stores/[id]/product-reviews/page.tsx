import ProductReviewsPage from '@/components/pages/seller-profile/ProductReviewsPage';

type Props = {
  params: {
    id: string;
  };
};

export default function ProductReviewPage({ params }: Props) {
  const storeId = Number(params.id);
  return <ProductReviewsPage storeId={storeId} />;
}