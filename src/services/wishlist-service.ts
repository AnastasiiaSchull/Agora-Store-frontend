import { Wishlist } from "@/types/wishlist";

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

export async function deleteWishlistItem(wishlistId: number, productId: number): Promise<boolean> {
  try {
    const res = await fetch(`http://localhost:5193/api/Wishlist/${wishlistId}/remove-product/${productId}`, {
      method: 'DELETE',
    });

    if (!res.ok) {
      console.error(`Failed to delete product ${productId} from wishlist ${wishlistId}. Status: ${res.status}`);
      return false;
    }

    return true;
  } catch (error) {
    console.error("Error deleting wishlist item:", error);
    return false;
  }
}

export async function addProductToWishlist(wishlistId: number, productId: number): Promise<boolean> {
  try {
    const res = await fetch(`http://localhost:5193/api/Wishlist/${wishlistId}/add-product/${productId}`, {
      method: "POST",
    });

    if (!res.ok) {
      console.error(`Failed to add product ${productId} to wishlist ${wishlistId}. Status: ${res.status}`);
      return false;
    }

    return true;
  } catch (error) {
    console.error("Error adding product to wishlist:", error);
    return false;
  }
}

export async function createWishlist(wishlist: Partial<Wishlist>): Promise<Wishlist> {
  const body = {
    name: wishlist.name,
    customer: wishlist.customer,
  };

  const response = await fetch("http://localhost:5193/api/Wishlist/create", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to create wishlist: ${errorText}`);
  }

  const createdWishlist = await response.json();
  return createdWishlist;
}
