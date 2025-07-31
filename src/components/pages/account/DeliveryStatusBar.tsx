"use client"

import "@/styles/globals.css";
import {useEffect, useState} from "react";
import {useTranslations} from "next-intl";

const statusProgressMap: Record<string, number> = {
    Pending: 8.33,
    InTransit: 16.66666666666667,
    InfoReceived: 24.99,
    PickedUp: 33.32,
    ArrivedAtFacility: 41.65,
    DepartedFacility: 49.98,
    ProcessedAtExport: 58.31,
    CustomsInProgress: 66.64,
    CustomsCleared: 74.97,
    OutForDelivery: 83.3,
    DeliveryAttempted: 91.63,
    Delivered: 100
};

const milestoneSteps = [
    {label: "ORDERED", percent: 0},
    {label: "DISPATCHED", percent: 30},
    {label: "OUT FOR DELIVERY", percent: 60},
    {label: "DELIVERED", percent: 100}
];

type Props = {
    status: keyof typeof statusProgressMap;
}

function DeliveryStatusBar({status}: Props) {
    const locale = useTranslations("YourOrders");
    const [progress, setProgress] = useState(0);
    const [statusTitle, setStatusTitle] = useState("");

    useEffect(() => {
        const percent = statusProgressMap[status] ?? 0;
        setProgress(percent);

    }, [status]);

    useEffect(() => {
        milestoneSteps.forEach((step) => {
            if (progress >= step.percent) {
                setStatusTitle(step.label);
            }
        });
    }, [progress]);

    return (
        <>
            <h1 className={"page-title"}
                style={{margin: "40px 0 40px 0"}}>{locale(statusTitle.toUpperCase())}</h1>
            <div className={"progress-bar-card"}>
                <div className="progress-container">
                    <div className="progress-bar">
                        <div
                            className="progress-fill"
                            style={{width: `${progress}%`}}
                        ></div>

                        {/*{milestoneSteps.map((step, index) => (*/}
                        {/*    <div*/}
                        {/*        key={step.label}*/}
                        {/*        className={`step ${progress >= step.percent ? 'active' : ''}`}*/}
                        {/*        style={{left: `${step.percent}%`}}*/}
                        {/*    >*/}
                        {/*        <span className="status-label">{locale(step.label.replace(/_/g, ' '))}</span>*/}
                        {/*    </div>*/}
                        {/*))}*/}
                        {milestoneSteps.map((step, index) => (
                            <div
                                key={step.label}
                                className={`step ${progress >= step.percent ? 'active' : ''}`}
                                style={{left: `${step.percent}%`}}
                            >
                            <span className={`status-label ${index % 2 === 0 ? 'top' : 'bottom'}`}>
                              {locale(step.label.replace(/_/g, ' '))}
                            </span>
                            </div>
                        ))}

                    </div>
                </div>
            </div>
        </>


    );

}

export default DeliveryStatusBar;