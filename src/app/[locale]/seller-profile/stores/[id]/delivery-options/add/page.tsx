import AddDeliveryOption from "@/components/pages/seller-profile/AddDeliveryOption";

type Props = {
    params: {
        id: string;
    };
};

export default function Page({ params }: Props) {
    const storeId = Number(params.id);
    return <AddDeliveryOption storeId={storeId} />;
}
