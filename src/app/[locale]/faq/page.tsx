import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";
import FAQPage from "@/components/pages/faq/FAQPage";

export default function FAQ() {
    return (
        <>
            <PageWrapper>
                <Navbar />
                <FAQPage />
                <Footer />
            </PageWrapper>
        </>
    );
}
