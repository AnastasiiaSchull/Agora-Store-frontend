import BasketServer from "@/components/pages/basket/BasketServer";
import Navbar from "@/components/ui/Navbar";
import {Footer} from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";

async function BasketPage() {
    return (
        <PageWrapper>
            <Navbar/>
            <BasketServer></BasketServer>
            <Footer/>
        </PageWrapper>

    );
}

export default BasketPage;

