import DeliveryOptionsPage from "@/components/pages/seller-profile/DeliveryOptionsPage";

type PageParams = {
    id: string;
};

export default async function Page(props: {params: Promise<PageParams> }) {
    const resolvedParams = await props.params;
    const numericId = Number(resolvedParams.id);
    return <DeliveryOptionsPage params={{ storeId: numericId }} />;
}
