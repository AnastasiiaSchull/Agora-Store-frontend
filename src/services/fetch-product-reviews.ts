export async function fetchProductReviews(storeId: number): Promise<ProductReview[]> {
  try {
    console.log("Fetching reviews for store:", storeId);

    const res = await fetch(`http://localhost:5193/api/product-reviews/store/${storeId}`, {
      cache: 'no-store',
    });

    if (!res.ok) {
      console.error(`Failed to fetch reviews. Status: ${res.status}`);
      return [];
    }

    const data = await res.json();

    if (Array.isArray(data)) {
      return data;
    }

    console.error("Invalid data format (not an array):", data);
    return [];
  } catch (error) {
    console.error("Error fetching reviews:", error);
    return [];
  }
}

export async function fetchFilteredProductReviews(storeId: number, field: string, value: string): Promise<ProductReview[]> {
  try {
    console.log("Fetching reviews for store:", storeId);

    const res = await fetch(`http://localhost:5193/api/product-reviews/get-filtered-reviews-by-store/id=${storeId}&filterField=${field}&filterValue=${value}`, {
      cache: 'no-store',
    });

    if (!res.ok) {
      console.error(`Failed to fetch reviews. Status: ${res.status}`);
      return [];
    }

    const data = await res.json();

    if (Array.isArray(data)) {
      return data;
    }

    console.error("Invalid data format (not an array):", data);
    return [];
  } catch (error) {
    console.error("Error fetching reviews:", error);
    return [];
  }
}

import { BasicProductReview } from "@/types/product-review";

export async function fetchProductReviewsByProductId(productId: number): Promise<BasicProductReview[]> {
  try {
    console.log("Fetching basic reviews for product:", productId);

    const res = await fetch(`http://localhost:5193/api/product-reviews/product/${productId}`, {
      cache: 'no-store',
    });
    if (res.status === 404) {     
      return [];
    }

    if (!res.ok) {
      console.error(`Failed to fetch reviews. Status: ${res.status}`);
      return [];
    }

    const data = await res.json();
    console.log("reviews: " + data);
    if (Array.isArray(data)) {
      return data as BasicProductReview[];
    }

    console.error("Invalid data format (not an array):", data);
    return [];
  } catch (error) {
    console.error("Error fetching reviews:", error);
    return [];
  }
}

