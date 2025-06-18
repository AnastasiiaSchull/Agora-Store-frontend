import ProductDetailsServer from "@/components/pages/products/ProductDetailsServer";
import PageWrapper from "@/components/ui/PageWrapper";

type Params = {
    id: string;
}
export default async function ProductPage( props: { params: Promise<Params> }) {
    const params = await props.params;
    return (
   <main>
      <PageWrapper>
        <ProductDetailsServer id={params.id} />
      </PageWrapper>
    </main>
  );
}
