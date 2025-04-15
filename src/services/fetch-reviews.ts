import decryptData from "@/services/session"

export interface Review {
  userName: string;
  userSurname: string;
  date: string;
  comment: string;
  rating: string;
}

export async function fetchReviews(sellerId: string): Promise<Review[]> {
  try {
    const responsedId = await decryptData(sellerId);

    const res = await fetch(`http://localhost:5193/api/seller-reviews/${responsedId}/reviews`, {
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
