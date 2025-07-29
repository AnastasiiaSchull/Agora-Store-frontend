import "@/styles/profile.css";
import { Roboto_Condensed } from 'next/font/google';
const robotoCondensed = Roboto_Condensed({ subsets: ['latin'], weight: ['400', '600'] });
import { getTranslations } from "next-intl/server";
import CustomBarChart from "./BarChart";
import CustomPieChart from "./PieChart";
import CustomLineChart from "./LineChart";
import ShopTable from "./ShopsCharts";
import SellerProfile from '@/components/pages/seller-profile/SellerProfile';
import { cookies } from 'next/headers';
import decryptData from "@/services/session"
import {InfoAbtStoresData, SalesByCategory, TotalStatisticsGeneral} from "@/types/seller-profile";
import api from "@/utils/axios";

async function Dashboard() {
  const locale = await getTranslations("AdminBusiness");
  /*get session section*/
  const cookieStore = await cookies();
  //let id:string = cookieStore.get('id')?.value ?? "";
  const id = cookieStore.get("id")?.value;

  if (!id) {
    throw new Error("Cookie 'id' is missing");
  }

  let sellerId: string | null;

  try {
    sellerId = await decryptData(id);
  } catch (error) {
    console.error("Error while decrypting sellerId:", error);
    throw new Error("SellerId can't be decrypting");
  }

  if (!sellerId) {
    return null;
  }



  const weeklyStatisticsResponse = await api.get<ChartData[]>(`/api/statistics/weekly-by-sales-general/${sellerId}`);
  const weeklyStatistics = weeklyStatisticsResponse.data;
  const transformedWeeklyStatistics = weeklyStatistics.map((item) => ({
    dayOfWeek: item.dayOfWeek,
    quantityOfSales: item.quantityOfSales,
  }));

  const infoAbtStoresResponse = await api.get<InfoAbtStoresData[]>(`/api/statistics/info-abt-stores/${sellerId}`);
  const infoAbtStoresStatistics = infoAbtStoresResponse.data;
  const transformedinfoAbtStoresStatistics = infoAbtStoresStatistics.map((item) => ({
    storeName: item.storeName,
    totalOrders: item.totalOrders,
    totalRevenue: item.totalRevenue,
  }));

  const monthlyRevenueResponse = await api.get<MonthyRevenue[]>(`/api/statistics/revenue/general-monthly/${sellerId}`);
  const monthlyRevenueStatistics = monthlyRevenueResponse.data;
  const transformedMonthlyRevenueStatistics = monthlyRevenueStatistics.map((item) => ({
    date: item.date,
    thisMonth: item.thisMonth,
    lastMonth: item.lastMonth,
  }));

  const salesByCategoryResponse = await api.get<SalesByCategory[]>(`/api/statistics/category-sales/${sellerId}`);
  const salesByCategoryStatistics = salesByCategoryResponse.data;
  const transformedSalesByCategoryStatistics = salesByCategoryStatistics.map((item) => ({
    categoryName: item.categoryName,
    quantityOfSales: item.quantityOfSales,
  }));

  const totalStatisticsResponse = await api.get<TotalStatisticsGeneral>(`/api/statistics/total-statistics-general/${sellerId}`);
  const totalStatistics: TotalStatisticsGeneral = totalStatisticsResponse.data;



  return (
    <div className="main-div">
      <div className="left-section"><SellerProfile sellerId={sellerId} /></div>
      <div className="right-section">
        <h1 className={`${robotoCondensed.className}`} style={{ paddingLeft: "65px" }}>{locale("DASHBOARD")}</h1>

        <div className="upper-info">
          <div className="child-of-upper-info">
            <label>{locale("Total products")}</label>
            <h2>{totalStatistics.totalProducts}</h2>
          </div>
          <div className="child-of-upper-info">
            <label>{locale("Total users")}</label>
            <h2>{totalStatistics.totalCustomers}</h2>
          </div>
          <div className="child-of-upper-info">
            <label>{locale("Total orders")}</label>
            <h2>{totalStatistics.totalOrderItems}</h2>
          </div>
          <div className="child-of-upper-info">
            <label>{locale("Total revenue")}</label>
            <h2>{totalStatistics.totalRevenue}</h2>
          </div>
          <div className="child-of-upper-info">
            <label>{locale("Rating")}</label>
            <h2>{totalStatistics.rating}</h2>
          </div>
        </div>
        {/*<div className="charts">
            <CustomBarChart data={transformedWeeklyStatistics}/>
            <CustomPieChart data={transformedSalesByCategoryStatistics} />
            
          </div>
          <div>
            <CustomLineChart data={transformedMonthlyRevenueStatistics}/>
          </div>
          <ShopTable data={transformedinfoAbtStoresStatistics}/>*/}

        <div className="charts">
          {transformedWeeklyStatistics.length > 0 ? (
            <CustomBarChart data={transformedWeeklyStatistics} />
          ) : (
            <div className="child-of-charts-epmty">
              <p>{locale("noStatisticsAvailable")}</p>
            </div>
          )}

          {transformedSalesByCategoryStatistics.length > 0 ? (
            <CustomPieChart data={transformedSalesByCategoryStatistics} />
          ) : (
            <div className="child-of-charts-epmty">
              <p>{locale("noSalesByCategoryData")}</p>
            </div>
          )}
        </div>

        <div>
          {transformedMonthlyRevenueStatistics.length > 0 ? (
            <CustomLineChart data={transformedMonthlyRevenueStatistics} />
          ) : (
            <div className="block-chart-empty">
              <p>{locale("noMonthlyRevenueData")}</p>
            </div>
          )}
        </div>
        <ShopTable data={transformedinfoAbtStoresStatistics}/>
      </div>
    </div>
  );
}

export default Dashboard;
