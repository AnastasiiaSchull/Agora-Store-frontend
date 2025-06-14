import PageWrapper from "@/components/ui/PageWrapper";
import Navbar from "@/components/ui/Navbar";
import {Footer} from "@/components/ui/Footer";
import CheckoutServer from "@/components/pages/checkout/CheckoutServer";

async function CheckoutPage() {
    return (
        <PageWrapper>
            <Navbar/>
            <CheckoutServer></CheckoutServer>
            <Footer/>
        </PageWrapper>
    );
}

export default CheckoutPage;