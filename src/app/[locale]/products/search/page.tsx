import SearchServer from "@/components/pages/products/SearchServer";
import PageWrapper from '@/components/ui/PageWrapper';

export default function SearchPage({ searchParams }: { searchParams: { query?: string, imageSearch?: string } }) {
  return(
  <PageWrapper>
   <SearchServer searchParams={searchParams} />
  </PageWrapper>
  );
}
