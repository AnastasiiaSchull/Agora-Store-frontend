
import OrderItems from "@/components/pages/seller-profile/OrderItems";

export async function GetNewOrders(id: number): Promise<OrderItem[]> {
    try {

        const response = await fetch(`http://localhost:5193/api/order/get-new-orders/${id}`);
        console.log(response);
        if (!response.ok) {
            throw new Error("Failed to fetch");
        }
        const data = await response.json();
        return data;

    } catch (error) {
        console.error("Error fetching stores:", error);
        return [];
    }
}