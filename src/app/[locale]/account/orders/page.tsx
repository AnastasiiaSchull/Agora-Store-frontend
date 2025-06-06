import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";
import YourOrders from "@/components/pages/account/YourOrders";
import "@/styles/your-orders.css";

type Props = {
  searchParams: {
    months?: string;
    page?: string;
    pageSize?: string;
  };
};

export default function YourOrdersPage({ searchParams }: Props) {
  return (
    <PageWrapper>
      <Navbar />
      <YourOrders searchParams={searchParams} />
      <Footer />
    </PageWrapper>
  );
}
