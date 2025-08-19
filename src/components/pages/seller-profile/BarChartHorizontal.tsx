"use client";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LabelList, Cell, Legend, ReferenceLine
} from 'recharts';
import "@/styles/profile.css";
import { useTranslations } from "next-intl";
import { useState, useEffect } from 'react';

interface CustomBarChartProps {
  data: { productName: string; quantitySold: number }[];
}

const CustomBarChartHorizontal: React.FC<CustomBarChartProps> = ({ data }) => {
  const locale = useTranslations("AdminBusiness");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  //const sortedData = [...data].sort((a, b) => b.quantitySold - a.quantitySold);
  const sortedData = [...data].sort((a, b) => a.quantitySold - b.quantitySold); 
  const colors = [
    "#1e90ff", "#4682b4", "#5f9ea0",
    "#76d7c4", "#ffcc80", "#ffa500",
    "#ff8c00", "#e67e22", "#ff7f50", 
    "#b0b0b0", "#a9a9a9"
  ];  

  const renderCustomLegend = () => {
    const midIndex = Math.ceil(sortedData.length / 2);
    const firstHalf = sortedData.slice(0, midIndex);
    const secondHalf = sortedData.slice(midIndex);

    return (
      <div className="legend-container">
        {/* Первый блок легенды */}
        <ul className="legend-list">
          {firstHalf.map((entry, index) => (
            <li key={index} className="legend-item">
              <div
                className="legend-color-box"
                style={{
                  backgroundColor: colors[index % colors.length]
                }}
              />
              <span className="legend-label">{entry.productName}</span>
            </li>
          ))}
        </ul>

        {/* Второй блок легенды */}
        <ul className="legend-list">
          {secondHalf.map((entry, index) => (
            <li key={index} className="legend-item">
              <div
                className="legend-color-box"
                style={{
                  backgroundColor: colors[(index + midIndex) % colors.length]
                }}
              />
              <span className="legend-label">{entry.productName}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <div className='child-of-charts'>
      <label className='label'>{locale("Top10Products")}</label>
      <div style={{ width: "85%", height: "80%" }}>
        <ResponsiveContainer>
          <BarChart
            data={sortedData}
            layout="vertical"
            className='chart'
            margin={{ top: 20, right: 60, left: 0, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={false} vertical={false} />
            
            {sortedData.map((entry, index) => (
              <ReferenceLine
                key={index}
                y={entry.productName}
                stroke="#ccc"
                strokeDasharray="3 3 "
                strokeWidth={1}
                ifOverflow="extendDomain"
                label=""              
              />
            ))}

            <XAxis
              type="number"
              tickFormatter={(value) => Math.floor(value).toString()}
              domain={[0, 'dataMax']}
              allowDecimals={false}
              tick={{ fontSize: 14 }}
            />
            <YAxis
              type="category"
              dataKey="productName"
              tick={false}
              axisLine={false}
              width={0}
            />
            <Tooltip />
            <Legend content={renderCustomLegend} />

            <Bar dataKey="quantitySold">
              <LabelList
                dataKey="productName"
                content={({ x, y, value }) => (
                  <text
                    x={Number(x) + 5}
                    y={Number(y) + 10}
                    fill="#333"
                    fontSize={12}
                    fontWeight={600}
                    dominantBaseline="middle"
                    style={{ pointerEvents: 'none', whiteSpace: 'nowrap' }}
                  >
                    {String(value)}
                  </text>
                )}
              />
              {sortedData.map((_, index) => (
                <Cell key={index} 
                fill={colors[index % colors.length]}
                style={{ minWidth: 25 }}   />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CustomBarChartHorizontal;
