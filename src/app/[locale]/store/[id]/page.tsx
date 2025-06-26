import PageWrapper from "@/components/ui/PageWrapper";
import StoreGrid from "@/components/pages/store/StoreGrid";

export default async function StorePage(props: any) {
  const params = await props.params;
  
  return (
    <main>
      <PageWrapper>
        <StoreGrid id={params.id} />
      </PageWrapper>
    </main>
  );
}
