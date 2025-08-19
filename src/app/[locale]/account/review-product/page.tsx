import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";
import ResponsiveLayout from "@/components/ui/ResponsiveLayout";
import AddProductReview from "@/components/pages/account/AddProductReview";

export default function ProductReview() {
    return (
        <>
            <PageWrapper>
                <AddProductReview />
                <Footer />
            </PageWrapper>
        </>
    );
}
