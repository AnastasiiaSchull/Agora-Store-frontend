import EditDeliveryOption from "@/components/pages/seller-profile/EditDeliveryOption";

type Props = {
    params: {
        id: string;
        deliveryOptionId: string;
    };
};

export default function Page({ params }: Props) {
    const storeId = Number(params.id);
    const deliveryOptionId = Number(params.deliveryOptionId);

    return (
        <EditDeliveryOption storeId={storeId} deliveryOptionId={deliveryOptionId} />
    );
}
