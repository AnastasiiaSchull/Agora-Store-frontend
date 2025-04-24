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
