"use client"
import "@/styles/order.css";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface ReturnItemProps {
    data: {
        id: number,
        date: string;
        quantity: number;
        status: string;

    }[];
}

const statuses = [
    { status: "Requested", backColor: "rgba(108, 117, 125, 0.15)", color: "rgba(108, 117, 125, 1)" },
    { status: "Approved", backColor: "rgba(25, 135, 84, 0.15)", color: "rgba(25, 135, 84, 1)" },
    { status: "Rejected", backColor: "rgba(255, 94, 0, 0.15)", color: "rgba(255, 94, 0, 1)" },
    { status: "InTransit", backColor: "rgba(111, 66, 193, 0.15)", color: "rgba(111, 66, 193, 1)" },
    { status: "Received", backColor: "rgba(40, 167, 69, 0.15)", color: "rgba(40, 167, 69, 1)" },
    { status: "UnderReview", backColor: "rgba(247, 231, 0, 0.15)", color: "rgba(247, 231, 0, 1)" },
    { status: "Cancelled", backColor: "rgba(220, 53, 69, 0.15)", color: "rgba(220, 53, 69, 1)" },
    { status: "WaitingForPickup", backColor: "rgba(119, 144, 237, 0.15)", color: "rgba(119, 144, 237, 1)" },
    { status: "PartialRefund", backColor: "rgba(255, 191, 0, 0.15)", color: "rgba(255, 191, 0, 1)" }
];
const getStatusBackColor = (status: string) => {
    return statuses.find((s) => s.status === status)?.backColor || "#eeeeee";
}
const getStatusColor = (status: string) => {
    return statuses.find((s) => s.status === status)?.color || "#eeeeee";
}
const ReturnItems: React.FC<ReturnItemProps> = ({ data }) => {
    const locale = useTranslations("AdminBusiness");
    let pathname = usePathname();
    if(pathname.includes("new-returns", 7))
        pathname = pathname.replace("new-returns", "returns");

    return (
        <div className="item-list-container">

            <div className="item-header">
                <div><strong>{locale("Date")}</strong></div>
                <div><strong>{locale("returnId")}</strong></div>
                <div><strong>{locale("Status")}</strong></div>
                <div><strong>{locale("Actions")}</strong></div>
            </div>

            {data.map((item, index) => (
                <div className="item" key={index}>
                    <div className="first-item-row">
                        <span>{item.date}</span>
                    </div>
                    <div className="first-item-row">
                        <span>{item.id}</span>
                    </div>
                    <div className="item-status" style={{ backgroundColor: getStatusBackColor(item.status), color: getStatusColor(item.status), borderColor: getStatusColor(item.status) }}>{locale(item.status)}</div>

                    <Link href={`${pathname}/${item.id}`} className={"item-actions"}>
                        <button>{locale("Details")}</button>
                    </Link>
                </div>
            ))}
        </div>

    );
};
export default ReturnItems;