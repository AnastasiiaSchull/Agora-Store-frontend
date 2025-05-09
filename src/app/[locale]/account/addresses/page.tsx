import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";
import YourAddresses from "@/components/pages/account/YourAddresses";

export default function AdressPage() {
  return (
    <>
     <PageWrapper>
      <Navbar />     
      <YourAddresses />      
      <Footer />
     </PageWrapper>
    </>
  );
}
