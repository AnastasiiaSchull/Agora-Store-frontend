
import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";
import ShoppingList from "@/components/pages/account/ShoppingList";
import "@/styles/shopping-list.css";
import ResponsiveLayout from "@/components/ui/ResponsiveLayout";

export default function ShoppingListPage() {

  return (
    <PageWrapper>
      <ResponsiveLayout>
        <ShoppingList />
      </ResponsiveLayout>
      <Footer />
    </PageWrapper>
  );
}
