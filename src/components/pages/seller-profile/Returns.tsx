import ReturnsClient from "@/components/pages/seller-profile/ReturnsClient";
import { GetFiltredReturns, GetReturns } from "@/services/returns";
import "@/styles/profile.css";
import { ReturnItem } from "@/types/seller-profile";

export default async function Returns({ searchParams, params, }: {
    params: { id: string };
    searchParams?: {
        page?: string;
        pageSize?: string;
        filterField?: string;
        filterValue?: string;
    };
}) {
    const page = parseInt(searchParams?.page || "1");
    const pageSize = parseInt(searchParams?.pageSize || "10");
    const filterField = searchParams?.filterField || "";
    const filterValue = (searchParams?.filterValue || "").toLowerCase();
    let data: ReturnItem[] = [];
    if (filterValue == "") {
        console.log("id store ->" + params.id);
        data = await GetReturns(parseInt(params.id));
    }

    if (filterValue != "") {
        data = await GetFiltredReturns(
            parseInt(params.id),
            filterField,
            filterValue)
    }
    const paginatedReturns = data.slice((page - 1) * pageSize, page * pageSize);

    return (
        <ReturnsClient
            id={parseInt(params.id)}
            page={page}
            pageSize={pageSize}
            returns={paginatedReturns}
            totalCount={data.length}
        />
    );
}