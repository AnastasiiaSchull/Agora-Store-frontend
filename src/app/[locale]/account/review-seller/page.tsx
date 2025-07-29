import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";
import AddSellerReview from "@/components/pages/account/AddSellerReview";
import ResponsiveLayout from "@/components/ui/ResponsiveLayout";

export default function SellerReview() {
    return (
        <>
            <PageWrapper>
                <ResponsiveLayout>
                    <AddSellerReview />
                </ResponsiveLayout>
                <Footer />
            </PageWrapper>
        </>
    );
}
