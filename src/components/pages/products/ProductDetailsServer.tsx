import { GetProduct, getSimilarProducts } from "@/services/products";
import { notFound } from "next/navigation";
import ProductDetailsClient from "@/components/pages/products/ProductDetailsClient";
import { fetchWishlists } from "@/services/wishlist-service";
import decryptData from "@/services/session";
import { cookies } from "next/headers";
import { Wishlist } from "@/types/wishlist";

export default async function ProductDetailsServer({ id }: { id: string }) {
  const product = await GetProduct(id);
  if (!product) return notFound();

  const cookieStore = await cookies();
  const customerId = cookieStore.get("id")?.value;

  let wishlists: Wishlist[] = [];
  if (customerId) {
    const decrypted = await decryptData(customerId);
    const customerIdDecrypted =
      typeof decrypted === "number" ? decrypted : parseInt(decrypted || "", 10);

    if (!isNaN(customerIdDecrypted)) {
      wishlists = await fetchWishlists(customerIdDecrypted);
    }
  }

  const similar = await getSimilarProducts(Number(id));

  return (
    <ProductDetailsClient
      product={product}
      similar={similar}
      wishlists={wishlists}
    />
  );
}

