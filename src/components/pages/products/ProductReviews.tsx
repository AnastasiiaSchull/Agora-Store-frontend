import { GetProduct } from "@/services/products";
import { notFound } from "next/navigation";
import ProductReviewsClient from "@/components/pages/products/ProductReviewsClient";
import {fetchProductReviewsByProductId} from '@/services/fetch-product-reviews';

export default async function ProductRewiewsPage({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams?: {
    page?: string;
    pageSize?: string;
  };
}) {
  const product = await GetProduct(params.id);
  if (!product) return notFound();

  const productId = Number(params.id);

  const reviews = await fetchProductReviewsByProductId(productId) || [];

  return (
    <ProductReviewsClient
      product={product}
      reviews={reviews}
      searchParams={searchParams}
    />
  );
}



