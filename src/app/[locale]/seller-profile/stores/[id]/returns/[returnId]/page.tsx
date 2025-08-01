import ReturnDetails from "@/components/pages/seller-profile/ReturnDetails";

type Props = {
    returnId: string;
    id: string;
};

export default async function ReturnDetailsPage(props: {params: Promise<Props>}) {
    const params = await props.params;
    const storeId = Number(params.id);
    const returnId = Number(params.returnId);

    return <ReturnDetails returnId={returnId} storeId={storeId}/>;
}