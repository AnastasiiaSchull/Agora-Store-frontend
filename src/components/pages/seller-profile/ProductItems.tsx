"use client"
import "@/styles/order.css";
import {useTranslations} from "next-intl";
import Link from "next/link";
import {usePathname} from "next/navigation";
interface ProductProps {
    data: {
        id: number,
        name: string;
        stockQuantity: number;
        isAvailable: boolean;
        price: number;
        imagePath: string;

    }[];
}

const statuses = [
    { status: true, backColor: "#28A74526", color: "#28A745" },
    { status: false, backColor: "#DC354526", color: "#DC3545" },
];
const getStatusBackColor = (status: boolean) => {
    return statuses.find((s) => s.status === status)?.backColor || "#eeeeee";
}
const getStatusColor = (status: boolean) => {
    return statuses.find((s) => s.status === status)?.color || "#eeeeee";
}
const setStatus = (status: boolean) => {
    if(status === true)
        return "Available"
    if(status === false)
        return "Not Available"
}

const Products: React.FC<ProductProps> = ({ data }) => {
    const locale = useTranslations("AdminBusiness");
    const pathname = usePathname();
    const currentLocale = pathname.split("/")[1];

    return (
        <div className="item-list-container">

            <div className="item-header">
                <div><strong>{locale("Image")}</strong></div>
                <div><strong>{locale("Name")}</strong></div>
                <div><strong>{locale("Status")}</strong></div>
                <div><strong>{locale("Actions")}</strong></div>
            </div>

            {data.map((item, index) => (
                <div className="item" key={index}>
                    <div className="first-item-row">
                        <div>
                            <img
                                src={item.imagePath}
                                alt={item.imagePath}
                                width={80}
                                height={80}
                            />
                        </div>
                    </div>

                    <div className="item-details">
                        <a href="#">{item.name}</a>
                        <div className="qty-subtotal">
                            {locale("Quantity")}: {item.stockQuantity}
                            <br />
                            Item subtotal: {item.price}
                        </div>
                    </div>

                    <div className="item-status" style={{ backgroundColor: getStatusBackColor(item.isAvailable), color: getStatusColor(item.isAvailable), borderColor: getStatusColor(item.isAvailable) }}>{locale(`${setStatus(item.isAvailable)}`)}</div>

                    <div className={"item-actions"}>
                        <Link href={`${pathname}/edit/${item.id}`} >
                            <button>{locale("Edit")}</button>
                        </Link>

                     

                    </div>

                    {/*make there two buttons for update and delete*/}
                </div>
            ))}
        </div>

    );
};
export default Products;