import PageWrapper from "@/components/ui/PageWrapper";
import ResponsiveLayout from "@/components/ui/ResponsiveLayout";
import BasketServer from "@/components/pages/basket/BasketServer";
import {Footer} from "@/components/ui/Footer";
import GenerateImage from "@/components/pages/account/GenerateImage";
import {GiftCard} from "@/types/account";
import api from "@/utils/axios";

type Props = {
    giftCardId: string;
}
export default async function GiftCardPage(props: {params: Promise<Props>}) {
    const params = await props.params;
    const giftCardId = Number(params.giftCardId);
    const responce = await api.get(`/api/gift-card/get/${giftCardId}`);
    const giftCard: GiftCard = responce.data;

    return (
        <PageWrapper>
            <ResponsiveLayout>
                <GenerateImage giftCard={giftCard}/>
            </ResponsiveLayout>
            <Footer/>
        </PageWrapper>


    );
}
