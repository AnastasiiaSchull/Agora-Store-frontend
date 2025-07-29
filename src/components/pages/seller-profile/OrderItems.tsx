"use client"
import "@/styles/order.css";
import {useTranslations} from "next-intl";
import Link from "next/link";
import {usePathname} from "next/navigation";
interface OrderItemProps {
    data: {
        id: number,
        date: string;
        quantity: number;
        priceAtMoment: number;
        status: string;
        productName: string;

    }[];
}

const statuses = [
    { status: "Pending", backColor: "#FFBF0026", color: "#FFBF00" },
    { status: "Processing", backColor: "#7790ED26", color: "#7790ED" },
    { status: "Shipped", backColor: "#6F42C126", color: "#6F42C1" },
    { status: "Delivered", backColor: "#28A74526", color: "#28A745" },
    { status: "Cancelled", backColor: "#DC354526", color: "#DC3545" },
    { status: "Refunded", backColor: "#6C757D26", color: "#6C757D" },
    { status: "Completed", backColor: "#19875426", color: "#198754" },
    { status: "PartialRefunded", backColor: "rgba(255, 191, 0, 0.15)", color: "rgba(255, 191, 0, 1)" },
    { status: "RefundRequested", backColor: "rgba(255, 94, 0, 0.15)", color: "rgba(255, 94, 0, 1)"},

];
const getStatusBackColor = (status: string) => {
    return statuses.find((s) => s.status === status)?.backColor || "#eeeeee";
}
const getStatusColor = (status: string) => {
    return statuses.find((s) => s.status === status)?.color || "#eeeeee";
}
const OrderItems: React.FC<OrderItemProps> = ({ data }) => {
    const locale = useTranslations("AdminBusiness");
    let pathname = usePathname();
    if(pathname.includes("new-orders", 7))
        pathname = pathname.replace("new-orders", "orders");

    const currentLocale = pathname.split("/")[1];
    return (
        <div className="item-list-container">

            <div className="item-header">
                <div><strong>{locale("Date")}</strong></div>
                <div><strong>{locale("product")}</strong></div>
                <div><strong>{locale("Status")}</strong></div>
                <div><strong>{locale("Actions")}</strong></div>
            </div>

            {data.map((item, index) => (
                <div className="item" key={index}>
                    <div className="first-item-row">
                        <span>{item.date}</span>
                    </div>

                    <div className="item-details">
                        <a href="#">{item.productName}</a>
                        <div className="qty-subtotal">
                            {locale("Quantity")}: {item.quantity}
                            <br />
                            Item subtotal: {item.priceAtMoment}
                        </div>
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
export default OrderItems;