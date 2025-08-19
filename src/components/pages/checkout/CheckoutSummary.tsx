"use client"
import {useEffect, useState} from "react";
import {useTranslations} from "next-intl";
import {Total} from "@/components/pages/checkout/GiftCardCodeForm";

export interface SummaryData {
    deliveriesPrice: number;
    total: number;
    items: number;
}
function CheckoutSummary() {
    const t = useTranslations("Checkout");
    const [summaryData, setSummaryData] = useState<SummaryData | null>(null);

    useEffect(() => {
        const loadFromStorage = () => {
            const data = sessionStorage.getItem('total');
            if (data) {
                try {
                    const parsed: SummaryData = JSON.parse(data);
                    if(parsed.total == 0 && parsed.total < parsed.deliveriesPrice)
                        parsed.items = 0;
                    else
                        parsed.items = parsed.total - parsed.deliveriesPrice;



                    setSummaryData(parsed);
                } catch (error) {
                    console.error('Ошибка при парсинге total:', error);
                }
            }
        };

        loadFromStorage(); // изначальная загрузка

        const handleTotalUpdated = (e: Event) => {
            const customEvent = e as CustomEvent<Total>;
            const newSummaryData: SummaryData = {
                total: customEvent.detail.total,
                deliveriesPrice: customEvent.detail.deliveriesPrice,
                items: customEvent.detail.total - customEvent.detail.deliveriesPrice
            };
            setSummaryData(newSummaryData);
        };
        window.addEventListener("totalUpdated", handleTotalUpdated);

        return () => {
            window.removeEventListener("totalUpdated", handleTotalUpdated);
        };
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