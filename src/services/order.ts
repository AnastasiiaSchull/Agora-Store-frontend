import OrderItems from "@/components/pages/seller-profile/OrderItems";
import {OrderItem, OrderItemFull} from "@/types/seller-profile";

export async function GetNewOrders(id: number): Promise<OrderItem[]> {
    try {

        const response = await fetch(`http://localhost:5193/api/order/get-new-orders/${id}`);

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

export async function GetOrders(id: number): Promise<OrderItem[]> {
    try {

        const response = await fetch(`http://localhost:5193/api/order/get-orders-by-store/${id}`);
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

export async function GetFiltredOrders(id: number, field: string, value: string): Promise<OrderItem[]> {
    try {

        const response = await fetch(`http://localhost:5193/api/order/get-filtered-orders-by-store/id=${id}&filterField=${field}&filterValue=${value}`);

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

export async function GetOrderDetails(id: number): Promise<OrderItemFull> {

    const response = await fetch(`http://localhost:5193/api/order/get-order-details/${id}`);

    if (!response.ok) {
        throw new Error("Failed to fetch");
    }
    const data = await response.json();

    return data;


}