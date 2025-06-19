import EditDeliveryOption from "@/components/pages/seller-profile/EditDeliveryOption";

type Props = {

    id: string;
    deliveryOptionId: string;

};

export default async function Page(props: { params: Promise<Props> }) {
    const params = await props.params;
    const storeId = Number(params.id);
    const deliveryOptionId = Number(params.deliveryOptionId);

    return (
        <EditDeliveryOption storeId={storeId} deliveryOptionId={deliveryOptionId}/>
    );
}
