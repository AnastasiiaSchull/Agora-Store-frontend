import ReturnsClient from "@/components/pages/seller-profile/ReturnsClient";
import { GetFiltredReturns, GetReturns } from "@/services/returns";
import "@/styles/profile.css";
import { ReturnItem } from "@/types/seller-profile";
import api from "@/utils/axios";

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
        const response = await api.get(`/api/return/get-returns-by-store/${parseInt(params.id)}`,);
        data = response.data;
        console.log("return from back ->", JSON.stringify(data, null, 2));
    }

    if (filterValue != "") {
        const response = await api.get(`/api/return/get-filtered-returns-by-store/id=${parseInt(params.id)}&filterField=${filterField}&filterValue=${filterValue}`);
        data = response.data;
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