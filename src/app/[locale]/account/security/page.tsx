import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";
import Security from "@/components/pages/account/LoginSecurityPage";
import ResponsiveLayout from "@/components/ui/ResponsiveLayout";

export default function SecurityPage() {
    return (
    <>
      <PageWrapper>
        <ResponsiveLayout>
          <Security />
        </ResponsiveLayout>
        <Footer />
      </PageWrapper>
    </>
  );
}
