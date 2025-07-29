
import {ReturnItem} from "@/types/seller-profile";


export async function GetReturns(id: number): Promise<ReturnItem[]> {
    try {

        const response = await fetch(`http://localhost:5193/api/return/get-returns-by-store/${id}`);
        if (!response.ok) {
            throw new Error("Failed to fetch");
        }
        const data = await response.json();
        console.log("returns from fetch:", JSON.stringify(data, null, 2));
        return data;
        

    } catch (error) {
        console.error("Error fetching returns:", error);
        return [];
    }
}

export async function GetFiltredReturns(id: number, field: string, value: string): Promise<ReturnItem[]> {
    try {

        const response = await fetch(`http://localhost:5193/api/return/get-filtered-returns-by-store/id=${id}&filterField=${field}&filterValue=${value}`);

        if (!response.ok) {
            throw new Error("Failed to fetch");
        }
        const data = await response.json();
        return data;

    } catch (error) {
        console.error("Error fetching returns: ", error);
        return [];
    }
}

export async function GetNewReturns(id: number): Promise<ReturnItem[]> {
    try {

        const response = await fetch(`http://localhost:5193/api/return/get-new-returns-by-store/${id}`);

        if (!response.ok) {
            throw new Error("Failed to fetch");
        }
        const data = await response.json();
        return data;

    } catch (error) {
        console.error("Error fetching new returns:", error);
        return [];
    }
}