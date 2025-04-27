import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";
import AccountDashboard from "@/components/pages/account/AccountDashboard";

export default function AccountPage() {
  return (
    <>
     <PageWrapper>
      <Navbar />     
      <AccountDashboard />      
      <Footer />
     </PageWrapper>
    </>
  );
}
