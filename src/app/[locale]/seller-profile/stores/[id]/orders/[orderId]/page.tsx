import OrderDetails from "@/components/pages/seller-profile/OrderDetails";

type Props = {
    orderId: string;
    id: string;

};

export default async function OrdersPage(props: {params: Promise<Props>}) {
    const params = await props.params;
    const storeId = Number(params.id);
    const orderId = Number(params.orderId);

    return <OrderDetails orderId={orderId} storeId={storeId}/>;
}
