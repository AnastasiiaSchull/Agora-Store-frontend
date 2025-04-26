import SearchServer from "@/components/pages/products/SearchServer";

export default function SearchPage({ searchParams }: { searchParams: { query?: string } }) {
  return <SearchServer searchParams={searchParams} />;
}
