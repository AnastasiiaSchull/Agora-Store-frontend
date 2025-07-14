import CheckoutConfirmServer from "@/components/pages/checkout/CheckoutConfirmServer";
import PageWrapper from "@/components/ui/PageWrapper";
import Navbar from "@/components/ui/Navbar";
import CheckoutAddressServer from "@/components/pages/checkout/CheckoutAddressServer";
import {Footer} from "@/components/ui/Footer";
import ResponsiveLayout from "@/components/ui/ResponsiveLayout";
type SearchParams = {
    data: string;
}
async function CheckoutConfirmPage(props : {searchParams: Promise<SearchParams>}) {
    const searchParams = await props.searchParams;
    return (

        <PageWrapper>
            <ResponsiveLayout>
                <CheckoutConfirmServer searchParams={searchParams}/>
            </ResponsiveLayout>
            <Footer/>
        </PageWrapper>

    )
}

export default CheckoutConfirmPage;