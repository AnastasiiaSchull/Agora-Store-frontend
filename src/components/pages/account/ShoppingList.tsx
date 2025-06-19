import { cookies } from "next/headers";
import ShoppingListClient from "@/components/pages/account/ShoppingListClient";
import decryptData from "@/services/session";
import { fetchWishlists } from "@/services/wishlist-service";

export default async function ShoppingListPage() {
  const cookieStore = await cookies();
  const id = cookieStore.get("id")?.value ?? "";

  if (!id) {
    throw new Error("Cookie 'id' is missing");
  }

  const decrypted = (await decryptData(id)) ?? "";
  const userId = typeof decrypted === "number" ? decrypted : parseInt(decrypted || "", 10);

  const wishlists = await fetchWishlists(userId);

  return <ShoppingListClient userId={userId} wishlists={wishlists} />;
}
