export async function fetchWishlists(userId: number): Promise<Wishlist[]> {
  try {
    console.log("Fetching wishlists for user:", userId);

    const res = await fetch(`http://localhost:5193/api/Wishlist/by-customer/${userId}`, {
      cache: 'no-store',
    });

    if (!res.ok) {
      console.error(`Failed to fetch wishlists. Status: ${res.status}`);
      return [];
    }

    const data = await res.json();
    console.log(data);
    if (Array.isArray(data)) {
      return data;
    }

    console.error("Invalid data format (not an array):", data);
    return [];
  } catch (error) {
    console.error("Error fetching wishlists:", error);
    return [];
  }
}