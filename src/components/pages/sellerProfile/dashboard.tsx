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

async function  Dashboard () {
  const locale = useTranslations("AdminBusiness");
  /*get session section*/
  const cookieStore = await cookies();
  let userId:string = cookieStore.get('userId')?.value ?? "";
  let role:string = cookieStore.get('role')?.value ?? "";
  const responsedUserId = await decryptData(userId);
  const responsedRole = await decryptData(role);
  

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
  const data2 = [
    { day: "Su", sales: 600 },
    { day: "Mon", sales: 550 },
    { day: "Tu", sales: 350 },
    { day: "We", sales: 400 },
    { day: "Th", sales: 350 },
    { day: "Fr", sales: 250 },
    { day: "Sa", sales: 336 },
  ];

  
  const data3 = [
    { date: "9.03", thisMonth: 2000, lastMonth: 1500 },
    { date: "10.03", thisMonth: 3000, lastMonth: 2000 },
    { date: "11.03", thisMonth: 4000, lastMonth: 3500 },
    { date: "12.03", thisMonth: 2500, lastMonth: 3000 },
    { date: "13.03", thisMonth: 4500, lastMonth: 4000 },
    { date: "14.03", thisMonth: 3500, lastMonth: 2500 },
    { date: "15.03", thisMonth: 6000, lastMonth: 5000 },
    { date: "16.03", thisMonth: 5000, lastMonth: 4500 },
    { date: "17.03", thisMonth: 4000, lastMonth: 3000 },
    { date: "18.03", thisMonth: 3500, lastMonth: 2000 },
    { date: "19.03", thisMonth: 5000, lastMonth: 4500 },
    { date: "20.03", thisMonth: 4000, lastMonth: 3000 },
    { date: "21.03", thisMonth: 3000, lastMonth: 2500 },
    { date: "22.03", thisMonth: 4000, lastMonth: 3500 },
    { date: "23.03", thisMonth: 4500, lastMonth: 3000 },
    { date: "24.03", thisMonth: 5500, lastMonth: 4000 },
    { date: "25.03", thisMonth: 6000, lastMonth: 5000 },
    { date: "26.03", thisMonth: 4500, lastMonth: 3000 },
    { date: "27.03", thisMonth: 5500, lastMonth: 4000 },
    { date: "28.03", thisMonth: 6000, lastMonth: 5000 },
    { date: "29.03", thisMonth: 300, lastMonth: 1500 },
    { date: "30.03", thisMonth: 9000, lastMonth: 5000 },
    { date: "1.04", thisMonth: 3050, lastMonth: 5000 },
    { date: "2.04", thisMonth: 900, lastMonth: 5000 },
    { date: "3.04", thisMonth: 300, lastMonth: 5000 },
    { date: "4.04", thisMonth: 9000, lastMonth: 5000 },
    { date: "5.04", thisMonth: 3050, lastMonth: 5000 },
    { date: "6.04", thisMonth: 900, lastMonth: 5000 },
    { date: "7.04", thisMonth: 9000, lastMonth: 5000 },
    { date: "8.04", thisMonth: 300, lastMonth: 5000 },
    { date: "9.04", thisMonth: 600, lastMonth: 5000 },
  ];
  const data4 = [
    { name: "Shop A", orders: 58, revenue: 8000 },
    { name: "Shop B", orders: 405, revenue: 20000 },
  ];
  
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
            <CustomBarChart data={data2}/>
            <CustomPieChart data={data} />
            
          </div>
          <div className="block-chart">
            <CustomLineChart data={data3}/>
          </div>
          <ShopTable data={data4}/>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
