"use client"
import "@/styles/order.css";
import {useTranslations} from "next-intl";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useRouter} from "next/navigation";
import Swal from 'sweetalert2';


interface ProductProps {
    data: {
        id: number,
        name: string;
        stockQuantity: number;
        isAvailable: boolean;
        price: number;
        imagePath: string;

    }[];

    storeId: number;
    isSellerBlocked: boolean;
}

const statuses = [
    {status: true, backColor: "#28A74526", color: "#28A745"},
    {status: false, backColor: "#DC354526", color: "#DC3545"},
];
const getStatusBackColor = (status: boolean) => {
    return statuses.find((s) => s.status === status)?.backColor || "#eeeeee";
}
const getStatusColor = (status: boolean) => {
    return statuses.find((s) => s.status === status)?.color || "#eeeeee";
}
const setStatus = (status: boolean) => {
    if (status === true)
        return "Available"
    if (status === false)
        return "Not Available"
}

const Products: React.FC<ProductProps> = ({data, storeId, isSellerBlocked}) => {
    const locale = useTranslations("AdminBusiness");
    const pathname = usePathname();
    const currentLocale = pathname.split("/")[1];
    const router = useRouter();

    const handleChange = async (e: React.ChangeEvent<HTMLSelectElement>, id: number) => {
        try {
            const value = e.target.value === "true";
            const form = new FormData();
            form.append("status", value.toString());
            const response = await fetch(`http://localhost:5193/api/products/update-status/${id}`, {
                method: "PUT",
                body: form,
            });
            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(errorText);
            }
            setTimeout(() => {
                router.push(`/${currentLocale}/seller-profile/stores/${storeId}/products`);
            }, 100);
        } catch (error) {
            Swal.fire({
                title: 'Error!',
                text: `${error}`,
                icon: 'error',
                confirmButtonText: 'OK'
            });
        }


    };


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
                            <br/>
                            Item subtotal: {item.price}
                        </div>
                    </div>

                    <select
                        className="item-status"
                        style={{
                            backgroundColor: getStatusBackColor(item.isAvailable),
                            color: getStatusColor(item.isAvailable),
                            borderColor: getStatusColor(item.isAvailable),
                        }}
                        value={String(item.isAvailable)}
                        onChange={(e) => handleChange(e, item.id)}
                        name="isAvailable"
                        disabled={isSellerBlocked}>

                        <option value="">{locale(`${setStatus(item.isAvailable)}`)}</option>
                        {statuses
                            .filter((s) => s.status !== item.isAvailable)
                            .map((status) => (
                                <option key={String(status.status)} value={String(status.status)}>
                                    {status.status ? "Available" : "Not Available"}
                                </option>
                            ))}
                    </select>


                    <div className={"item-actions"}>
                        <Link href={`${pathname}/edit/${item.id}`}>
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