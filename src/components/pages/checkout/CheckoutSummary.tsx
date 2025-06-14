"use client"
import {useEffect, useState} from "react";

interface SummaryData {
    deliveriesPrice: number;
    total: number;
    items: number;
}
function CheckoutSummary() {
    const [summaryData, setSummaryData] = useState<SummaryData | null>(null);

    useEffect(() => {
        const data = sessionStorage.getItem('total');
        if (data) {
            try {
                const parsedSummaryData: SummaryData = JSON.parse(data);
                parsedSummaryData.items = parsedSummaryData.total - parsedSummaryData.deliveriesPrice;
                setSummaryData(parsedSummaryData);

            } catch (error) {
                console.error('Ошибка при парсинге localStorage:', error);
            }
        }
    }, []);

    useEffect(() => {
        console.log("data:" ,summaryData);
    }, [summaryData]);

    return (
        <div className="summary">
            <p>Item: <span>${summaryData?.items}</span></p>
            <p>Postage & Packing: <span>${summaryData?.deliveriesPrice}</span></p>
            <p><strong>Order Total:</strong> <span className="total">${summaryData?.total}</span></p>
        </div>
    );
}
export default CheckoutSummary;