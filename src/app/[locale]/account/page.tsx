import { Footer } from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";
import AccountDashboard from "@/components/pages/account/AccountDashboard";
import ResponsiveLayout from "@/components/ui/ResponsiveLayout";

export default function AccountPage() {
  return (
    <>
      <PageWrapper>
        <ResponsiveLayout>
          <AccountDashboard />
        </ResponsiveLayout>
        <Footer />
      </PageWrapper>
    </>
  );
}
