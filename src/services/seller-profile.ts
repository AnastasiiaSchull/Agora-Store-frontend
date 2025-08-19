import decryptData from "@/services/session"
import {InfoAbtStoresData, SalesByCategory, TotalStatisticsGeneral} from "@/types/seller-profile";

export async function GetWeeklyStatisticsGeneral(id: string): Promise<ChartData[]> {
  try {

    const responsedId = await decryptData(id);

    const response = await fetch(`http://localhost:5193/api/statistics/weekly-by-sales-general/${responsedId}`);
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

export async function GetInfoAbtStores(sellerId:string): Promise<InfoAbtStoresData[]>{
  try{
    const responsedId = await decryptData(sellerId);

    const response = await fetch(`http://localhost:5193/api/statistics/info-abt-stores/${responsedId}`);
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


export async function GetMonthyRevenueGeneral(sellerId:string): Promise<MonthyRevenue[]>{
  try{
    const responsedId = await decryptData(sellerId);

    const response = await fetch(`http://localhost:5193/api/statistics/revenue/general-monthly/${responsedId}`);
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

export async function GetSalesByCategoryGeneral(sellerId:string): Promise<SalesByCategory[]>{
  try{
    const responsedId = await decryptData(sellerId);
    const response = await fetch(`http://localhost:5193/api/statistics/category-sales/${responsedId}`);
   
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
export async function GetTotalStatisticsGeneral(sellerId:string): Promise<TotalStatisticsGeneral>{
  try{
    const responsedId = await decryptData(sellerId);
    const response = await fetch(`http://localhost:5193/api/statistics/total-statistics-general/${responsedId}`);
   
    if (!response.ok) {
      throw new Error("Failed to fetch");
    }
    const data = await response.json();
    return data as TotalStatisticsGeneral; 
  }
  catch(error){
    console.error("Error fetching stores:", error);
    throw error;
  }

}