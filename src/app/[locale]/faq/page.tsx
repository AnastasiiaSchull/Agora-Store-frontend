import { Footer } from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";
import FAQPage from "@/components/pages/faq/FAQPage";
import ResponsiveLayout from "@/components/ui/ResponsiveLayout";

export default function FAQ() {
  return (
    <>
      <PageWrapper>
        <ResponsiveLayout>
          <FAQPage />
        </ResponsiveLayout>
        <Footer />
      </PageWrapper>
    </>
  );
}
