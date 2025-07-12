import { GetProduct, getSimilarProducts } from "@/services/products";
import { notFound } from "next/navigation";
import ProductDetailsClient from "@/components/pages/products/ProductDetailsClient";
import { fetchWishlists } from "@/services/wishlist-service";
import decryptData from "@/services/session";
import { cookies } from "next/headers";
import { Wishlist } from "@/types/wishlist";
import ResponsiveLayout from "@/components/ui/ResponsiveLayout";

export default async function ProductDetailsServer({ id }: { id: string }) {
  const product = await GetProduct(id);
  if (!product) return notFound();

  const cookieStore = await cookies();
  const customerId = cookieStore.get("id")?.value;

  let wishlists: Wishlist[] = [];
  let customerIdDecrypted: number | null = null; 

  if (customerId) {
    const decrypted = await decryptData(customerId);
    const parsedId =
      typeof decrypted === "number" ? decrypted : parseInt(decrypted || "", 10);

    if (!isNaN(parsedId)) {
      customerIdDecrypted = parsedId;
      wishlists = await fetchWishlists(parsedId);
    }
  }

  const similar = await getSimilarProducts(Number(id));

  return (
     <ResponsiveLayout>
    <ProductDetailsClient
      product={product}
      similar={similar}
      wishlists={wishlists}
      customerId={customerIdDecrypted} 
    />
    </ResponsiveLayout>
  );
}


