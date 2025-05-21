import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";
import YourOrders from "@/components/pages/account/YourOrders";

export default function AdressPage() {
  return (
    <>
     <PageWrapper>
      <Navbar />     
      <YourOrders />      
      <Footer />
     </PageWrapper>
    </>
  );
}
