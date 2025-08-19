import BasketServer from "@/components/pages/basket/BasketServer";
import Navbar from "@/components/ui/Navbar";
import {Footer} from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";
import ResponsiveLayout from "@/components/ui/ResponsiveLayout";

async function BasketPage() {
    return (
        <PageWrapper>
            <ResponsiveLayout>
                <BasketServer></BasketServer>
            </ResponsiveLayout>
            <Footer/>
        </PageWrapper>

    );
}

export default BasketPage;

