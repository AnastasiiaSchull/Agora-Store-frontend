import {Roboto_Condensed} from 'next/font/google';
import StoreProfile from "@/components/pages/seller-profile/StoreProfile";
import {getTranslations} from "next-intl/server";
import "@/styles/globals.css";
import "@/styles/profile.css";
import "@/styles/order.css";
const robotoCondensed = Roboto_Condensed({subsets: ['latin'], weight: ['400', '600']});
import {GetOrderDetails} from "@/services/order";
import ShipmentForm from "@/components/pages/seller-profile/ShippentForm";
import {OrderItemFull} from "@/types/seller-profile";
import api from "@/utils/axios";

interface Props {
    orderId: number;
    storeId: number;
}


export default async function OrderDetails({orderId, storeId}: Props) {
    const statuses = [
        { status: "Pending", backColor: "#FFBF0026", color: "#FFBF00" },
        { status: "Processing", backColor: "#7790ED26", color: "#7790ED" },
        { status: "Shipped", backColor: "#6F42C126", color: "#6F42C1" },
        { status: "Delivered", backColor: "#28A74526", color: "#28A745" },
        { status: "Cancelled", backColor: "#DC354526", color: "#DC3545" },
        { status: "Refunded", backColor: "#6C757D26", color: "#6C757D" },
        { status: "Completed", backColor: "#19875426", color: "#198754" },
        { status: "RefundRequested", backColor: "rgba(255, 94, 0, 0.15)", color: "rgba(255, 94, 0, 1)"},
        { status: "PartialRefunded", backColor: "rgba(255, 191, 0, 0.15)", color: "rgba(255, 191, 0, 1)" },

    ];
    const locale = await getTranslations("AdminBusiness");
    let data : OrderItemFull;
    const res = await api.get(`/api/order/get-order-details/${orderId}`);
    data = res.data;
    const address = data?.shippingDTO.addressDTO;
    const shipping = data?.shippingDTO;
    const product = data?.productDTO;
    const user = data?.orderDTO.customerDTO.userDTO;

    const getStatusBackColor = (status: string) => {
        return statuses.find((s) => s.status === status)?.backColor || "#eeeeee";
    }
    const getStatusColor = (status: string) => {
        return statuses.find((s) => s.status === status)?.color || "#eeeeee";
    }

    return (
        <div className="main-div">
            <div className="left-section">
                <StoreProfile storeId={storeId}/>
            </div>
            <div className="right-section">
                <h1 className={`${robotoCondensed.className}`}>{locale("ORDER DETAILS")}</h1>
                <div style={{margin: "40px 0 0 40px", fontSize: "20px"}}><strong>{locale("Purchase Date")}: </strong>{data?.date}</div>

                <div className="relative-block">
                    <h3 className="header" style={{margin: "24px 0 10px 30px"}}>{locale("Ship to")}</h3>

                    <div className="ship-to-grid">

                        <div className="ship-to-column">
                            <p><span className="label-for-ship-to-column">{locale("Name")}:</span> {user?.name} {user?.surname}</p>
                            <p><span className="label-for-ship-to-column">{locale("Address")}:</span> {address.city} {address?.postalCode} {address?.street} {address?.building} / {address?.appartement} </p>
                        </div>
                        <div className="ship-to-column">
                            <p><span className="label-for-ship-to-column">{locale("Delivery type")}: </span>{shipping?.deliveryOptionsDTO.type}</p>
                            <p><span className="label-for-ship-to-column">{locale("Country")}:</span> {address.countryName}</p>

                        </div>
                        <div className="ship-to-column">
                            <p><span className="label-for-ship-to-column">{locale("Contact Buyer")}:</span><a href={`mailto:${user?.email}`}>{user?.email}</a></p>
                            <p><span className="label-for-ship-to-column">{locale("Contact")}:</span> {user?.phoneNumber}</p>
                        </div>
                    </div>
                </div>
                <div className="relative-block">
                    <h3 className="header" style={{margin: "24px 0 10px 30px"}}>{locale("order")}</h3>
                    <div className={"product-card-header"}>
                        <div><strong>{locale("Image")}</strong></div>
                        <div><strong>{locale("Order Item ID")}</strong></div>
                        <div><strong>{locale("Product name")}</strong></div>
                        <div><strong>{locale("Order Status")}</strong></div>
                        <div><strong>{locale("Unit price")}</strong></div>
                        <div><strong>{locale("Proceeds")}</strong></div>
                    </div>
                    <div className={"product-card"}>
                        <div>
                            <img
                                src={product.imagePath}
                                alt={product.imagePath}
                                width={80}
                                height={80}
                            />
                        </div>
                        <div>{data?.id}</div>
                        <div style={{maxWidth: "200px"}}>
                            <a  style={{ color: "blue" }}>{product.name}</a>
                            <div>{locale("Quantity")}: {data.quantity}</div>
                        </div>
                        <div className="item-status" style={{ backgroundColor: getStatusBackColor(data.status), color: getStatusColor(data.status), borderColor: getStatusColor(data.status) }}>
                            {data?.status}
                        </div>
                        <div style={{alignItems: "center"}}>${product?.price}</div>
                        <div style={{ textAlign: "right" }}>
                            <div><strong>Item total:</strong> ${data?.priceAtMoment}</div>
                        </div>
                    </div>


                </div>
                <div className="relative-block">
                    <h3 className="header" style={{margin: "24px 0 10px 30px"}}>{locale("Confirm shipment")}</h3>
                    <ShipmentForm orderItemId={orderId} shippingDTO={shipping}/>
                </div>
            </div>


        </div>
    );
}
