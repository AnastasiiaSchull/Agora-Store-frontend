import decryptData from "@/services/session"

export async function fetchYourOrders(id: string): Promise<CustomerOrder[]> {
  try {

    const responsedId = await decryptData(id);

    const response = await fetch(`http://localhost:5193/api/order/get-orders-by-customer/${responsedId}`, {      
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error("Failed to fetch");
    }

    const data = await response.json();
    console.log(data);
    return data;    
  } catch (error) {
    console.error("Error fetching orders:", error);
    return [];
  }
}
