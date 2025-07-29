import { GetProduct } from "@/services/products";
import { notFound } from "next/navigation";
import ProductReviewsClient from "@/components/pages/products/ProductReviewsClient";
import {fetchProductReviewsByProductId} from '@/services/fetch-product-reviews';
import api from "@/utils/axios";

export default async function ProductRewiewsPage({ id }: { id: string }) {
  const product = await GetProduct(id);
  if (!product) return notFound();

  const productId = Number(id);

  const response = await api.get(`/api/product-reviews/product/${productId}`);
  if (response.status !== 200) {
    console.error(`Failed to fetch reviews. Status: ${response.status}`);
    return [];
  }
  const reviews = response.data;
  return (
    <ProductReviewsClient
          product={product}
          reviews={reviews}/>
  );
}


