import SearchServer from "@/components/pages/products/SearchServer";
import PageWrapper from '@/components/ui/PageWrapper';

type SearchParams = {
    query?: string,
    imageSearch?: string
};
export default async function SearchPage(props:  { searchParams: Promise<SearchParams> }) {
    const searchParams = await props.searchParams;
    return (
        <PageWrapper>
            <SearchServer searchParams={searchParams}/>
        </PageWrapper>
    );
}
