import BuyGiftCard from "@/components/pages/account/BuyGiftCard";
import PageWrapper from "@/components/ui/PageWrapper";
import ResponsiveLayout from "@/components/ui/ResponsiveLayout";
import BasketServer from "@/components/pages/basket/BasketServer";
import {Footer} from "@/components/ui/Footer";
import {cookies} from "next/headers";
import decryptData from "@/services/session";

async function BuyGiftCardPage(){
    const cookieStore = await cookies();
    const id = cookieStore.get('userId')?.value ?? "";
    const customerId = cookieStore.get('id')?.value ?? "";
    const customerIdNumber: number = Number((await decryptData(customerId)) ?? "");
    return(
        <PageWrapper>
            <ResponsiveLayout>
                <BuyGiftCard customerId={customerIdNumber}></BuyGiftCard>
            </ResponsiveLayout>
            <Footer/>
        </PageWrapper>


    );
}
export default BuyGiftCardPage;