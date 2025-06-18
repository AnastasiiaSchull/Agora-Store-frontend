"use client"
import {useEffect, useState} from "react";
import {useTranslations} from "next-intl";

interface SummaryData {
    deliveriesPrice: number;
    total: number;
    items: number;
}
function CheckoutSummary() {
    const t = useTranslations("Checkout");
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

    return (
        <div className="summary">
            <p>{t("Item")}: <span>${summaryData?.items}</span></p>
            <p>{t("Postage & Packing")}: <span>${summaryData?.deliveriesPrice}</span></p>
            <p><strong>{t("Order Total")}:</strong> <span className="total">${summaryData?.total}</span></p>
        </div>
    );
}
export default CheckoutSummary;