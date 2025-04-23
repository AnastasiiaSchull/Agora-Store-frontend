interface ChartData {
    dayOfWeek: string;
    quantityOfSales: number;
}
interface InfoAbtStoresData {
    storeName: string;
    totalOrders: number;
    totalRevenue: number;
}
interface MonthyRevenue {
    date: string;
    thisMonth: number;
    lastMonth: number;
}
interface SalesByCategory {
    categoryName: string;
    quantityOfSales: number;
}


interface TotalStatisticsGeneral {
    totalProducts: number;
    totalOrderItems:number;
    totalRevenue: string;
    totalCustomers: number;
    rating: number;
}

interface Review {
    userName: string;
    userSurname: string;
    date: string;
    comment: string;
    rating: string;
  }  

interface OrderItem {
    date: string;
    name: string;
    quantity: number;
    priceAtMoment: number;
    status: string;
    productDTO: {
        name: string;
    };

}
