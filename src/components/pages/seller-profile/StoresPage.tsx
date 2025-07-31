import { Roboto_Condensed } from 'next/font/google';
const robotoCondensed = Roboto_Condensed({ subsets: ['latin'], weight: ['400', '600'] });

import "@/styles/menu-profile.css";
import "@/styles/profile.css";
import "@/styles/globals.css";
import { getTranslations } from 'next-intl/server';
import StoreProfile from '@/components/pages/seller-profile/StoreProfile';
import {fetchStores, Store} from '@/services/fetch-stores';
import { cookies } from 'next/headers';
import decryptData from "@/services/session"
import CustomBarChart from "./BarChart";
import CustomLineChart from "./LineChart";
import { GetWeeklyStatisticsStore, GetMonthyRevenueStore, GetTotalStatisticsStore, GetTop10ProductsStore } from "@/services/store-profile";
import CustomBarChartHorizontal from './BarChartHorizontal';
import api from "@/utils/axios";

type Props = {
  storeId: number;
};

export default async function StoresPage({ storeId }: Props) {
  const locale = await getTranslations('AdminBusiness');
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


  const storesResponse = await api.get<Store[]>(`/api/stores/${sellerId}/stores`);
  const stores: Store[] = storesResponse.data;
  const store = stores.find((s) => s.id === storeId);

  const weeklyStatisticsResponse = await api.get<ChartData[]>(`/api/statistics/weekly-by-sales/${storeId}`);
  const weeklyStatistics: ChartData[] = weeklyStatisticsResponse.data;
  const transformedWeeklyStatistics = weeklyStatistics.map((item) => ({
    dayOfWeek: item.dayOfWeek,
    quantityOfSales: item.quantityOfSales,
  }));

  const topProductsResponse = await api.get<ChartDataHoriz[]>(`/api/statistics/top-products/${storeId}`);
  const topProducts: ChartDataHoriz[] = topProductsResponse.data;
  const transformedTopProducts = topProducts.map((item) => ({
    productName: item.productName,
    quantitySold: item.quantitySold,
  }));

  const monthlyRevenueResponse = await api.get<MonthyRevenue[]>(`/api/statistics/revenue/general-monthly/store/${storeId}`);
  const monthlyRevenueStatistics: MonthyRevenue[] = monthlyRevenueResponse.data;
  const transformedMonthlyRevenueStatistics = monthlyRevenueStatistics.map((item) => ({
    date: item.date,
    thisMonth: item.thisMonth,
    lastMonth: item.lastMonth,
  }));

  const totalStatisticsResponse = await api.get<TotalStatisticsStore>(`/api/statistics/total-statistics/${storeId}`);
  const totalStatistics: TotalStatisticsStore = totalStatisticsResponse.data;

  return (
    <div className="main-div">
      <div className="left-section">
        <StoreProfile storeId={storeId} />
      </div>
      <div className="right-section">
        {store ? (
          <h1 className={`${robotoCondensed.className} page-title`}>{store.name}</h1>
        ) : (
          <h1 className={`${robotoCondensed.className} page-title`}>{locale('storeNotFound')}
          </h1>
        )}

        <div className="upper-infostore">
          <div className="child-of-upper-info">
            <label>{locale('Total products')}</label>
            <h2>{totalStatistics.totalSoldItems}</h2>
          </div>
          <div className="child-of-upper-info">
            <label>{locale('Total users')}</label>
            <h2>{totalStatistics.totalCustomers}</h2>
          </div>
          <div className="child-of-upper-info">
            <label>{locale('Total orders')}</label>
            <h2>{totalStatistics.totalOrderItems}</h2>
          </div>
          <div className="child-of-upper-info">
            <label>{locale('Total revenue')}</label>
            <h2>{totalStatistics.totalRevenue}</h2>
          </div>
        </div>
        <div className="charts">
          {transformedWeeklyStatistics.length > 0 ? (
            <CustomBarChart data={transformedWeeklyStatistics} />
          ) : (
            <div className='child-of-charts-epmty'><p>{locale("noStatisticsAvailable")}</p></div>
          )}

          {transformedTopProducts.length > 0 ? (
            <CustomBarChartHorizontal data={transformedTopProducts} />
          ) : (
            <div className='child-of-charts-epmty'><p>{locale("noTopProductsData")}</p></div>
          )}
        </div>

        <div>
          {transformedMonthlyRevenueStatistics.length > 0 ? (
            <CustomLineChart data={transformedMonthlyRevenueStatistics} />
          ) : (
            <div className='block-chart-empty'><p>{locale("noMonthlyRevenueData")}</p></div>
          )}
        </div>
      </div>
    </div>
  );
}
