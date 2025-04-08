import decryptData from "@/services/session"

export async function GetWeeklyStatisticsGeneral(id: string): Promise<ChartData[]> {
    try {
       
    const responsedId = await decryptData(id);

      const response = await fetch(`http://localhost:5193/api/statistics/weekly-by-sales-general/${responsedId}`); 
      if (!response.ok) {
        throw new Error("Failed to fetch");
      }
      const data = await response.json();
      console.log(data);
      return data;
      
    } catch (error) {
      console.error("Error fetching stores:", error);
      return [];
    }
  }