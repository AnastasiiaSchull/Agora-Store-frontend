import ProductDetailsServer from "@/components/pages/products/ProductDetailsServer";
import PageWrapper from "@/components/ui/PageWrapper";

export default function ProductPage({ params }: { params: { id: string } }) {
  return (
   <main>
      <PageWrapper>
        <ProductDetailsServer id={params.id} />
      </PageWrapper>
    </main>
  );
}
