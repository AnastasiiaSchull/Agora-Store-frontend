import PageWrapper from "@/components/ui/PageWrapper";
import Navbar from "@/components/ui/Navbar";
import {Footer} from "@/components/ui/Footer";
import CheckoutAddressServer from "@/components/pages/checkout/CheckoutAddressServer";

async function CheckoutAddressPage() {
    return (
        <PageWrapper>
            <Navbar/>
            <CheckoutAddressServer></CheckoutAddressServer>
            <Footer/>
        </PageWrapper>
    );
}

export default CheckoutAddressPage;