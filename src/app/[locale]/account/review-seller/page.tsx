import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";
import AddSellerReview from "@/components/pages/account/AddSellerReview";

export default function SellerReview() {
    return (
        <>
            <PageWrapper>
                <Navbar />
                <AddSellerReview />
                <Footer />
            </PageWrapper>
        </>
    );
}
