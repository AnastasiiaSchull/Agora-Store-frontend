import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";
import YourAddresses from "@/components/pages/account/YourAddresses";
import ResponsiveLayout from "@/components/ui/ResponsiveLayout";

export default function AdressPage() {
  return (
    <>
     <PageWrapper>
         <ResponsiveLayout>
             <YourAddresses />
         </ResponsiveLayout>
      <Footer />
     </PageWrapper>
    </>
  );
}
