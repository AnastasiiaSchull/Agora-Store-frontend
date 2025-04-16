interface ChartData {
    dayOfWeek: string;
    quantityOfSales: number;
}
interface ChartDataHoriz {
    productName: string;
    quantitySold: number;
}
interface MonthyRevenue {
    date: string;
    thisMonth: number;
    lastMonth: number;
}
interface TotalStatisticsStore {
    totalSoldItems: number;
    totalOrderItems:number;
    totalRevenue: string;
    totalCustomers: number;
}
