"use client";
import { PieChart, Pie, Tooltip, Cell, Legend,ResponsiveContainer } from "recharts";
import "@/styles/profile.css";
import { useTranslations } from "next-intl";

const data = [
    { name: "HHuhduich", sales: 600 },
    { name: "gbgbf", sales: 550 },
    { name: "fbgfgbgf", sales: 350 },
    { name: "ofjvfojv", sales: 400 },
    { name: "fvbrbztbz", sales: 400 },
    { name: "jggggjg", sales: 60 },
    { name: "zbtztzntzz", sales: 60 },
    
];

const COLORS = ["#1f78b4", "#a6cee3", "#efe3c2", "#1b6699", "#052a5e"];

const SaleByCategory = () => {
    const locale = useTranslations("AdminBusiness");

    const renderLabel = (entry: { sales: number; name: string }) => {
        const total = data.reduce((acc, item) => acc + item.sales, 0);
        const percentage = ((entry.sales / total) * 100).toFixed(2);
        return `${percentage}%`;
    };

    return (
        <div className="child-of-charts">
            <label className="label">{locale("Sale by category")}</label>
            <div style={{ width: "75%", height: "80%" }}>
                <ResponsiveContainer className={"chart"}>
                    <PieChart>
                        <Pie
                            data={data}
                            dataKey="sales"
                            label={renderLabel}
                            labelLine={false}
                            innerRadius="50%"
                            outerRadius="80%"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend
                            iconType="square"
                            layout="horizontal"
                            verticalAlign="bottom"
                            align="left"
                            payload={data.map((entry, index) => ({
                                value: entry.name,
                                type: "square",
                                color: COLORS[index],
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

export default SaleByCategory;

