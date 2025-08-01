import { GetProduct } from "@/services/products";
import { notFound } from "next/navigation";
import ProductReviewsClient from "@/components/pages/products/ProductReviewsClient";
import {fetchProductReviewsByProductId} from '@/services/fetch-product-reviews';
import api from "@/utils/axios";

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

  const response = await api.get(`/api/products/details/${params.id}`);
  const product = response.data;
  
  if (!product) return notFound();

  const productId = Number(params.id);

  let reviews = [];
  
  try {
    const response = await api.get(`/api/product-reviews/product/${productId}`);
    reviews = response.data;
  } catch (error: any) {
    if (error.response?.status === 404) {
      reviews = [];
    } else {
      console.error('Error fetching reviews:', error);
      reviews = [];
    }
  }

  return (
    <ProductReviewsClient
      product={product}
      reviews={reviews}
      searchParams={searchParams}
    />
  );
}


