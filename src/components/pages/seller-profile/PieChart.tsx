"use client";

import { PieChart, Pie, Tooltip, Cell, Legend, ResponsiveContainer } from "recharts";
import "@/styles/profile.css";
import { useTranslations } from "next-intl";

interface SaleByCategoryProps {
    data: { categoryName: string; quantityOfSales: number }[];
   
}
const COLORS = ["#1f78b4", "#a6cee3", "#efe3c2", "#1b6699", "#052a5e"];
const CustomPieChart: React.FC<SaleByCategoryProps> = ({ data }) => {
    const locale = useTranslations("AdminBusiness");

    const renderLabel = (entry: { quantityOfSales: number; categoryName: string }) => {
        const total = data.reduce((acc, item) => acc + item.quantityOfSales, 0);
        const percentage = ((entry.quantityOfSales / total) * 100).toFixed(2);
        return `${percentage}%`;
    };

    return (
        <div className="child-of-charts">
            <label className="label">{locale("Sale by category")}</label>
            <div style={{ width: "75%", height: "80%" }}>
                <ResponsiveContainer className="chart">
                    <PieChart>
                        <Pie
                            data={data}
                            dataKey="quantityOfSales"
                            label={renderLabel}
                            labelLine={false}
                            innerRadius="50%"
                            outerRadius="80%"
                            nameKey="categoryName"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend
                            iconType="square"
                            layout="horizontal"
                            verticalAlign="bottom"
                            align="left"
                            payload={data.map((entry, index) => ({
                                value: entry.categoryName,
                                type: "square",
                                color: COLORS[index % COLORS.length],
                            }))}
                            wrapperStyle={{
                                position: "absolute",
                                bottom: "10px",
                                left: "10px",
                            }}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default CustomPieChart;
