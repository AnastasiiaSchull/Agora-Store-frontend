"use client"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer} from 'recharts';
import "@/styles/profile.css"
import { useTranslations } from "next-intl";
import { useState, useEffect } from 'react';

interface CustomBarChartProps {
    data: { dayOfWeek: string; quantityOfSales: number }[];
  }
  
const CustomBarChart: React.FC<CustomBarChartProps> = ({ data }) => {
    const locale = useTranslations("AdminBusiness");
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true); 
    }, []);

    if (!isClient) {
        return null;
    }

    return (
        <div className='child-of-charts'>
            <label className='label'>{locale("Weekly sales")}</label>
            <div style={{ width: "85%", height: "80%" }}>
                <ResponsiveContainer>
                <BarChart  data={data} className='chart'>
                <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="dayOfWeek" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="quantityOfSales" fill="#ffa600"/>
                </BarChart>
                </ResponsiveContainer>
                
            </div>
            
        </div>
    );
};

export default CustomBarChart;
