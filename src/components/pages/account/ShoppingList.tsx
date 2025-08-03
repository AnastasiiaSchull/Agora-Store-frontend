import {cookies} from "next/headers";
import ShoppingListClient from "@/components/pages/account/ShoppingListClient";
import decryptData from "@/services/session";
import {fetchWishlists} from "@/services/wishlist-service"; 
import api from "@/utils/axios";

export default async function ShoppingListPage() {
    const cookieStore = await cookies();
    const id = cookieStore.get("id")?.value ?? "";

    if (!id) {
        throw new Error("Cookie 'id' is missing");
    }

    const decrypted = (await decryptData(id)) ?? "";
    const userId = typeof decrypted === "number" ? decrypted : parseInt(decrypted || "", 10);

    const response = await api.get(`/api/Wishlist/by-customer/${userId}`, {
        headers: {
            'Cache-Control': 'no-store',
        },
        withCredentials: true
    });
    if (response.status !== 200) {
        console.error(`Failed to fetch wishlists. Status: ${response.status}`);
        return [];
    }
    const wishlists = await response.data;


    return <ShoppingListClient userId={userId} wishlists={wishlists}/>;
}
