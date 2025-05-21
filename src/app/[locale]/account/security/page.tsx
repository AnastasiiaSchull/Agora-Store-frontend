import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";
import Security from "@/components/pages/account/LoginSecurityPage";

export default function SecurityPage() {
    return (
        <>
            <PageWrapper>
                <Navbar />
                <Security />
                <Footer />
            </PageWrapper>
        </>
    );
}
