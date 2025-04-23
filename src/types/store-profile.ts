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

interface ProductReview {
    userName: string;
    userSurname: string;
    productName: string;
    productDescription: string;
    productImage: string;
    productRating: string;
    date: string;
    comment: string;
    rating: string;
  }
