
import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";
import CustomerService from "@/components/pages/account/CustomerService";
import ResponsiveLayout from "@/components/ui/ResponsiveLayout";

export default function CustomerServicePage() {
   
  return (
    <PageWrapper>
        <ResponsiveLayout>
            <CustomerService />
        </ResponsiveLayout>
      <Footer />
    </PageWrapper>
  );
}
