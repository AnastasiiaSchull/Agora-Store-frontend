import {GetProduct, getSimilarProducts} from "@/services/products";
import {notFound} from "next/navigation";
import ProductDetailsClient from "@/components/pages/products/ProductDetailsClient";
import {fetchWishlists} from "@/services/wishlist-service";
import decryptData from "@/services/session";
import {cookies} from "next/headers";
import {Wishlist} from "@/types/wishlist";
import ResponsiveLayout from "@/components/ui/ResponsiveLayout";
import api from "@/utils/axios";
import {Product} from "@/types/product";

export default async function ProductDetailsServer({id}: { id: string }) {
    const response = await api.get(`/api/products/details/${id}`);
    if (response.status !== 200) {
        throw new Error("Failed to fetch");
    }
    const product = response.data;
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
            const response = await api.get(`/api/Wishlist/by-customer/${parsedId}`);
            if (response.status !== 200) {
                console.error(`Failed to fetch wishlists. Status: ${response.status}`);
                return [];
            }
            wishlists = response.data;
        }
    }

    const similarProductsResponse = await api.get(`/api/products/similar/${Number(id)}`);
    if (similarProductsResponse.status !== 200) throw new Error("Error fetching similar products");
    const similar: Product[] = similarProductsResponse.data;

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


