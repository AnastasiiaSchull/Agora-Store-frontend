import { Footer } from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";
import ReturnProduct from "@/components/pages/account/ReturnProduct";

type Params = {
    orderItemId: string;
}

export default async function ReturnProductPage(props: {params: Promise<Params>}) {
    const params = await props.params;
    console.log("Order item ID:", params.orderItemId);
    return (
        <>
            <PageWrapper>
                <ReturnProduct orderItemId={params.orderItemId} />
                <Footer />
            </PageWrapper>
        </>
    );
}
