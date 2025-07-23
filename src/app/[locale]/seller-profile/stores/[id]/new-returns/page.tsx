
import NewReturns from "@/components/pages/seller-profile/NewReturns";

type NewReturnsPageProps = {
    params: Promise<{ id: string }>;
    searchParams?: Promise<{
        page?: string;
        pageSize?: string;
    }>;
};
export default async function NewReturnsPage(props: NewReturnsPageProps) {
    const params = await props.params;
    const searchParams = await props.searchParams;
    const page = parseInt( searchParams?.page || "1");
    const pageSize = parseInt( searchParams?.pageSize || "10");


    return <NewReturns id={parseInt( params.id)} page={page} pageSize={pageSize}/>;
}

