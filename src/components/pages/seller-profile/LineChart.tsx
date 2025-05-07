"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import "@/styles/profile.css";
import { useTranslations } from "next-intl";

interface MonthlyRevenueProps {
  data: { date: string; thisMonth: number; lastMonth: number }[];
 
}
const CustomLineChart: React.FC<MonthlyRevenueProps> = ({ data }) => {
  const locale = useTranslations("AdminBusiness");
  return (
    <div className='block-chart'>
      <label className="label">{locale("Monthly revenue")}</label>
      <div className="child-of-block-chart">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend
              iconType="square"
              wrapperStyle={{
                position: "relative",
                marginTop: "10px",
              }}
              align="left"
              verticalAlign="bottom"
            />
            <Line
              type="monotone"
              dataKey="thisMonth"
              stroke="#1f78b4"
              strokeWidth={2}
            />
            <Line
              type="monotone"
              dataKey="lastMonth"
              stroke="#a6cee3"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CustomLineChart;
