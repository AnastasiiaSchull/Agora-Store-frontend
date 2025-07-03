import {SalesByCategory} from "@/types/seller-profile";
import decryptData from "@/services/session";

export async function GetCategories(): Promise<Category[]>{
    try{
        const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
        console.log(baseUrl);
        const response = await fetch(`${baseUrl}/api/categories`);

        if (!response.ok) {
            throw new Error("Failed to fetch");
        }
        const data = await response.json();
        return data;
    }
    catch(error){
        console.error("Error fetching stores:", error);
        return [];
    }

}

export async function GetSubcategory(id: number): Promise<Subcategory | null>{
    try{
        const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
        console.log(baseUrl);
        const response = await fetch(`${baseUrl}/api/subcategories/${id}`);

        if (!response.ok) {
            throw new Error("Failed to fetch");
        }
        const data = await response.json();
        return data;
    }
    catch(error){
        console.error("Error fetching stores:", error);
        return null;
    }

}