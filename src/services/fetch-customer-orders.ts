import decryptData from "@/services/session";
import {CustomerOrder} from "@/types/account";


export async function fetchYourOrders(id: string, months?: number): Promise<CustomerOrder[]> {
  try {
    const responsedId = await decryptData(id);

    const url = new URL(`http://localhost:5193/api/order/get-orders-by-customer/${responsedId}`);
    if (months) {
      url.searchParams.append("months", months.toString());
    }

    const response = await fetch(url.toString(), {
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

