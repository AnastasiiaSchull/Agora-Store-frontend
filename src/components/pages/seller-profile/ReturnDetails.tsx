import "@/styles/profile.css";
import "@/styles/order.css";
import "@/styles/return-product.css";
import api from "@/utils/axios";
import StoreProfile from "@/components/pages/seller-profile/StoreProfile";
import { getTranslations } from "next-intl/server";
import { Roboto_Condensed } from 'next/font/google';
import { ReturnItemDetails } from "@/types/seller-profile";

interface Props {
    returnId: number;
    storeId: number;
}

const robotoCondensed = Roboto_Condensed({ subsets: ['latin'], weight: ['400', '600'] });

export default async function ReturnDetails({ returnId, storeId }: Props) {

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

    const locale = await getTranslations("AdminBusiness");

    let data: ReturnItemDetails;
    const res = await api.get(`/api/return/get-return-details/${returnId}`);
    data = res.data;
    console.log("return details ->" + data);

    return (
        <div className="main-div" >
            <div className="left-section">
                <StoreProfile storeId={storeId} />
            </div>
            <div className="right-section" style={{ paddingBottom: "40px" }}>
                <h1 className={`${robotoCondensed.className}`}> {locale("returnDetails")} </h1>
                <div className="relative-block">
                    <h3 className="header" style={{ margin: "24px 0 10px 30px" }}>{locale("return")}</h3>
                    <div className={"product-card-header-r return"}>
                        <div><strong>{locale("Date")}</strong></div>
                        <div><strong>{locale("Return ID")}</strong></div>
                        <div><strong>{locale("Return Reason")}</strong></div>
                        <div><strong>{locale("Return Status")}</strong></div>
                    </div>
                    <div className={"product-card-r return"}>
                        <div>{data?.returnDate}</div>
                        <div>{data?.returnItemId}</div>
                        <div className="return-reason">{data?.reason}</div>
                        <div className="item-status" style={{ backgroundColor: getStatusBackColor(data.status), color: getStatusColor(data.status), borderColor: getStatusColor(data.status) }}>
                            {data?.status}
                        </div>
                    </div>
                </div>
                <div className="relative-block">
                    <h3 className="header" style={{ margin: "24px 10px 10px 30px" }}>{locale("order")}</h3>
                    <div className="product-card-header-r order">
                        <div><strong>{locale("Image")}</strong></div>
                        <div><strong>{locale("Product name")}</strong></div>
                        <div><strong>{locale("Order Item ID")}</strong></div>
                        <div><strong>{locale("Order Date")}</strong></div>
                        <div><strong>{locale("Price")}</strong></div>
                    </div>
                    <div className={"product-card-r order"}>
                        <div>
                            <img
                                src={data?.productImage ?? undefined}
                                alt={data?.productImage ?? ''}
                                width={80}
                                height={80}
                            />
                        </div>
                        <div>
                            <a className="product-name" style={{ color: "blue" }}>
                                {data?.productName}
                            </a>
                        </div>
                        <div>{data?.orderItemId}</div>
                        <div>{data?.orderDate}</div>

                        <div style={{ alignItems: "center" }}>${data?.price}</div>
                    </div>
                </div>

                <div className="relative-block">
                    <h3 className="header" style={{ margin: "24px 0 10px 30px" }}>{locale("customer")}</h3>
                    <div className="ship-to-grid">
                        <div className="ship-to-column">
                            <p><span className="label-for-ship-to-column">{locale("Name")}:</span> {data?.userName} {data?.userSurname}</p>
                            <p><span className="label-for-ship-to-column">{locale("Address")}:</span>  {data?.street} {data?.building} / {data?.appartement}</p>
                        </div>
                        <div className="ship-to-column">
                            <p><span className="label-for-ship-to-column">{locale("city")}: </span>{data?.city}</p>
                            <p><span className="label-for-ship-to-column">{locale("Country")}:</span> {data.country}</p>

                        </div>
                        <div className="ship-to-column">
                            <p><span className="label-for-ship-to-column">{locale("Contact")}:</span> {data?.telephone}</p>
                            <p><span className="label-for-ship-to-column">{locale("Email")}:</span> {data?.email}</p>
                        </div>
                    </div>
                </div>
                <div className="relative-block" style={{ marginBottom: "40px" }}>
                    <h3 className="header" style={{ margin: "24px 10px 10px 30px" }}>{locale("Change Of Status")}</h3>
                    {/*<ChangeStatusForm returnItemId={orderId}/>*/}
                </div>
            </div>
        </div>
    );
}