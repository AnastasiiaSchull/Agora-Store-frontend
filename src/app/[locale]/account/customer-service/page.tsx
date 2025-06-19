
import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";
import CustomerService from "@/components/pages/account/CustomerService";

export default function CustomerServicePage() {
   
  return (
    <PageWrapper>
      <Navbar />
      <CustomerService />
      <Footer />
    </PageWrapper>
  );
}
