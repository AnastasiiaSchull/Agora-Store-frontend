import { OrderItemFull } from "@/types/seller-profile";
import { getTranslations } from "next-intl/server";
import "@/styles/your-orders.css";
import "@/styles/globals.css";
import Image from "next/image";
import DeliveryStatusBar from "@/components/pages/account/DeliveryStatusBar";
import { cookies } from "next/headers";

type Props = {
  orderItem: OrderItemFull;
};

async function TrackOrder({ orderItem }: Props) {
  const locale = await getTranslations("YourOrders");
  const address = orderItem.shippingDTO.addressDTO;
  const user = orderItem.orderDTO.customerDTO.userDTO;
  const cookie = await cookies();
  const currentLocale = cookie.get("NEXT_LOCALE")?.value;
  return (
    <div className={"main-container"}>
      <h1 className={"page-title"}>
        {locale("ARRIVING")} {orderItem.shippingDTO.arrivingDate}
      </h1>
      <div className={"order-card-for-track "}>
        <img
          src={
            orderItem.productDTO.imagePath?.startsWith("http")
              ? orderItem.productDTO.imagePath
              : `${process.env.NEXT_PUBLIC_API_BASE_URL}${orderItem.productDTO.imagePath}`
          }
          alt={orderItem.productDTO.name}
          width={120}
          height={120}
          className="image"
        />
        <div style={{ flexDirection: "column", width: "100%", margin: "0" }}>
          <p className={"tracked-product-name"}>{orderItem.productDTO.name}</p>
          <a href={`/${currentLocale}/account/orders`} style={{}}>
            {locale("See all orders")}
          </a>
        </div>
      </div>
      <div>
        <DeliveryStatusBar status={orderItem.shippingDTO.status} />
      </div>
      <div>
        <h1 className={"page-title"} style={{ margin: "5 0px 0 40px 0" }}>
          {locale("DELIVERY ADDRESS")}
        </h1>
        <div className={"address-card"}>
          <p>
            <strong>
              {user.name} {user.surname}
            </strong>
          </p>
          <p>
            {address.building} {address.street}, {address.city},{" "}
            {address.countryName}
          </p>
          <p>
            <strong>{locale("Phone number")}:</strong> {user.phoneNumber}
          </p>
        </div>
      </div>
    </div>
  );
}

export default TrackOrder;
