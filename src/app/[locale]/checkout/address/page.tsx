import PageWrapper from "@/components/ui/PageWrapper";
import Navbar from "@/components/ui/Navbar";
import {Footer} from "@/components/ui/Footer";
import CheckoutAddressServer from "@/components/pages/checkout/CheckoutAddressServer";
import ResponsiveLayout from "@/components/ui/ResponsiveLayout";

async function CheckoutAddressPage() {
    return (
        <PageWrapper>
            <ResponsiveLayout>
                <CheckoutAddressServer></CheckoutAddressServer>
            </ResponsiveLayout>
            <Footer/>
        </PageWrapper>
    );
}

export default CheckoutAddressPage;