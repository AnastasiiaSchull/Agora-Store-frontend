import OrderDetails from "@/components/pages/seller-profile/OrderDetails";

type Props = {
    params: {
        orderId: string;
        id: string;
    };
};

export default async function OrdersPage({ params }: Props) {
    const storeId = Number(params.id);
    const orderId = Number(params.orderId);

    return <OrderDetails orderId={orderId} storeId={storeId} />;
}
