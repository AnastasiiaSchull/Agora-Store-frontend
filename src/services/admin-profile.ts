import {SalesByCategory} from "@/types/seller-profile";
import decryptData from "@/services/session";
import { Category } from "./categories";
import { Subcategory } from "@/types/subcategory";
import { Discount } from "@/types/admin-profile";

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

export async function fetchDiscounts(): Promise<Discount[]> {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
  const response = await fetch(`${baseUrl}/api/discount`);
  if (!response.ok) throw new Error("Failed to fetch discounts");
  return await response.json();
}

export async function deleteDiscount(id: number): Promise<boolean> {
    try {
        const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
        const response = await fetch(`${baseUrl}/api/discount/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete discount");
        }

        return true;
    } catch (error) {
        console.error("Error deleting discount:", error);
        return false;
    }
}

export const fetchDiscountTypes = async (): Promise<{ key: string; value: number }[]> => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/discount/types`);
  if (!res.ok) throw new Error("Failed to fetch discount types");
  return res.json(); 
};

export async function getDiscountById(id: number) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/discount/${id}`);
  if (!response.ok) {
    throw new Error("Failed to fetch discount");
  }
  return response.json();
}
