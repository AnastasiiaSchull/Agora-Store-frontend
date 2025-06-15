
import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";
import ShoppingList from "@/components/pages/account/ShoppingList";

export default function ShoppingListPage() {
   
  return (
    <PageWrapper>
      <Navbar />
      <ShoppingList />
      <Footer />
    </PageWrapper>
  );
}
