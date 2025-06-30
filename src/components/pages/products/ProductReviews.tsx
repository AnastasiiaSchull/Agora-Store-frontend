import { GetProduct } from "@/services/products";
import { notFound } from "next/navigation";
import ProductReviewsClient from "@/components/pages/products/ProductReviewsClient";
import {fetchProductReviewsByProductId} from '@/services/fetch-product-reviews';

export default async function ProductRewiewsPage({ id }: { id: string }) {
  const product = await GetProduct(id);
  if (!product) return notFound();

  const prodactId = Number(id);

  const reviews = await fetchProductReviewsByProductId(prodactId) || [];

  return (
    <ProductReviewsClient
          product={product}
          reviews={reviews}/>
  );
}


