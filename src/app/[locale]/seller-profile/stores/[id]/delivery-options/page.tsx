import DeliveryOptionsPage from "@/components/pages/seller-profile/DeliveryOptionsPage";

type Props = {
    params: {
        id: string;
    };
};

export default function Page({ params }: Props) {
    const storeId = Number(params.id);
    return <DeliveryOptionsPage storeId={storeId} />;
}
