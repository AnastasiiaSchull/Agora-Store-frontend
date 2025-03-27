"use client"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import "@/styles/profile.css"
import { useTranslations } from "next-intl";

/* use fetch here*/
const data = [
    { day: "Su", sales: 600 },
    { day: "Mon", sales: 550 },
    { day: "Tu", sales: 350 },
    { day: "We", sales: 400 },
    { day: "Th", sales: 350 },
    { day: "Fr", sales: 250 },
    { day: "Sa", sales: 336 },
];

const WeeklySales = () => { /* take data and use for another pages*/
    const locale = useTranslations("AdminBusiness");
    return (
        <div className='child-of-charts'>
            <label className='label'>{locale("Weekly sales")}</label>
            <BarChart width={386} height={350} data={data} className='chart'>
            <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="sales" fill="#ffa600"></Bar>
            </BarChart>
        </div>
    );
};
    


export default WeeklySales;
