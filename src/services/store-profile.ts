
export async function GetWeeklyStatisticsStore(storeId: number): Promise<ChartData[]> {
  try {
    const response = await fetch(`http://localhost:5193/api/statistics/weekly-by-sales/${storeId}`);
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

export async function GetTop10ProductsStore(storeId: number): Promise<ChartDataHoriz[]> {
  try {
    const response = await fetch(`http://localhost:5193/api/statistics/top-products/${storeId}`);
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



export async function GetMonthyRevenueStore(storeId: number): Promise<MonthyRevenue[]>{
  try{
    const response = await fetch(`http://localhost:5193/api/statistics/revenue/general-monthly/store/${storeId}`);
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

export async function GetTotalStatisticsStore(storeId: number): Promise<TotalStatisticsStore>{
  try{
    const response = await fetch(`http://localhost:5193/api/statistics/total-statistics/${storeId}`);
   
    if (!response.ok) {
      throw new Error("Failed to fetch");
    }
    const data = await response.json();
    return data as TotalStatisticsStore; 
  }
  catch(error){
    console.error("Error fetching stores:", error);
    throw error;
  }

}