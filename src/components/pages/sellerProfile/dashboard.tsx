import "@/styles/profile.css";
import { Roboto_Condensed } from 'next/font/google';
const robotoCondensed = Roboto_Condensed({ subsets: ['latin'], weight: ['400', '600'] });
import { useTranslations } from "next-intl";
import CustomBarChart from "./barChart";
import CustomPieChart from "./pieChart";
import CustomLineChart from "./lineChart"; 
import ShopTable from "./shopsCharts";
import SellerProfile from '@/components/pages/sellerProfile/sellerProfile';
import { cookies } from 'next/headers';
import decryptData from "@/services/session"
import { GetInfoAbtStores, GetMonthyRevenueGeneral, GetSalesByCategoryGeneral, GetWeeklyStatisticsGeneral } from "@/services/seller-profile";

async function  Dashboard () {
  const locale = useTranslations("AdminBusiness");
  /*get session section*/
  const cookieStore = await cookies();
  let id:string = cookieStore.get('id')?.value ?? "";

  const weeklyStatistics = await GetWeeklyStatisticsGeneral(id);
  const transformedWeeklyStatistics = weeklyStatistics.map((item) => ({
    dayOfWeek: item.dayOfWeek,  
    quantityOfSales: item.quantityOfSales, 
  }));
  
  const infoAbtStoresStatistics = await GetInfoAbtStores(id);
  const transformedinfoAbtStoresStatistics = infoAbtStoresStatistics.map((item) => ({
    storeName: item.storeName,
    totalOrders: item.totalOrders,
    totalRevenue: item.totalRevenue
  }));
  
   
  const monthlyRevenueStatistics = await GetMonthyRevenueGeneral(id);
  const transformedMonthlyRevenueStatistics = monthlyRevenueStatistics.map((item) => ({
    date: item.date,
    thisMonth: item.thisMonth,
    lastMonth: item.lastMonth
  }));
  
  const salesByCategoryStatistics = await GetSalesByCategoryGeneral(id);
  const transformedSalesByCategoryStatistics = salesByCategoryStatistics.map((item) => ({
    categoryName: item.categoryName,
    quantityOfSales: item.quantityOfSales
  }));

  const data = [
    { name: "HHuhduich", sales: 600 },
    { name: "gbgbf", sales: 550 },
    { name: "fbgfgbgf", sales: 350 },
    { name: "ofjvfojv", sales: 400 },
    { name: "fvbrbztbz", sales: 400 },
    { name: "jggggjg", sales: 60 },
    { name: "zbtztzntzz", sales: 60 },
  ];
  /* use fetch here*/
 

  
  return (
    <div>
      <div className="main-div">
      <div className="left-section"><SellerProfile/></div>
        <div className="right-section">
          <h1 className={`${robotoCondensed.className}`}>{locale("DASHBOARD")}</h1>

          <div className="upper-info">
            <div className="child-of-upper-info">
              <label>{locale("Total sales")}</label>
              <h2>201</h2>
            </div>
            <div className="child-of-upper-info">
              <label>{locale("Total users")}</label>
              <h2>23</h2>
            </div>
            <div className="child-of-upper-info">
              <label>{locale("Total orders")}</label>
              <h2>502</h2>
            </div>
            <div className="child-of-upper-info">
              <label>{locale("Total revenue")}</label>
              <h2>5000</h2>
            </div>
            <div className="child-of-upper-info">
              <label>{locale("Rating")}</label>
              <h2>5</h2>
            </div>
          </div>
          <div className="charts">
            <CustomBarChart data={transformedWeeklyStatistics}/>
            <CustomPieChart data={transformedSalesByCategoryStatistics} />
            
          </div>
          <div className="block-chart">
            <CustomLineChart data={transformedMonthlyRevenueStatistics}/>
          </div>
          <ShopTable data={transformedinfoAbtStoresStatistics}/>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
