import Returns from "@/components/pages/seller-profile/Returns";

type ReturnsPageProps = {
    params: Promise<{ id: string }>;
    searchParams?: Promise<{
        page?: string;
        pageSize?: string;
        filterField?: string;
        filterValue?: string;
    }>;
};
export default async function ReturnsPage(props: ReturnsPageProps) {
    return (
        <Returns params={await props.params} searchParams={await props.searchParams} />
    );
}