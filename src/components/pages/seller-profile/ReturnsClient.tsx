"use client";

import ReturnItems from "@/components/pages/seller-profile/ReturnItems";
import ExportOrdersPart from "@/components/pages/seller-profile/ExportOrdersPart";
import FiltrationPanel from "@/components/ui/FiltrationPanel";
import { PaginationWithLinks } from "@/components/ui/pagination/paginationWithLinks";
import PaginationClientSelect from "@/components/ui/pagination/paginationClientSelect";
import StoreProfile from "@/components/pages/seller-profile/StoreProfile";
import { useTranslations } from "next-intl";
import "@/styles/globals.css";
import "@/styles/profile.css";
import { useRouter, useSearchParams } from "next/navigation";
import { ReturnItem } from "@/types/seller-profile";
import {Roboto_Condensed} from 'next/font/google';

const robotoCondensed = Roboto_Condensed({subsets: ['latin'], weight: ['400', '600']});

interface Props {
    returns: ReturnItem[];
    page: number;
    pageSize: number;
    id: number;
    totalCount: number;
}

export default function ReturnsClient({ returns, page, pageSize, id, totalCount }: Props) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const filterField = searchParams.get("filterField") || "";
    const filterValue = searchParams.get("filterValue") || "";
    const locale = useTranslations("AdminBusiness");
    const handleFilterChange = (field: string, value: string) => {


        if (filterField === field && filterValue === value) return;
        console.log(field, value);
        const params = new URLSearchParams(searchParams.toString());
        params.set("filterField", field);
        params.set("filterValue", value);
        params.set("page", "1");

        router.push(`?${params.toString()}`);

    };
    console.log("returns:", JSON.stringify(returns, null, 2));
    const transformedReturns = returns.map((item) => ({
        id: item.id,        
        quantity: item.quantity,
        date: item.returnDTO.returnDate,
        status: item.returnDTO.status
    }));

    console.log("transformedReturns:", JSON.stringify(transformedReturns, null, 2));

    const filterOptions = [
        { value: "status", label: locale("Status") },
        { value: "date", label: locale("Date") },
    ];

    return (
        <>

            <div className="main-div">
                <div className="left-section">
                    <StoreProfile storeId={id} />
                </div>
                <div className="right-section">
                    <h1 className={`${robotoCondensed.className}`}> {locale("returns")} </h1>

                    <div className="pagination-select">
                        <PaginationClientSelect
                            page={page}
                            pageSize={pageSize}
                            totalCount={totalCount}
                        />
                    </div>

                    <div className="filtration-export-block">
                        <FiltrationPanel onFilterChange={handleFilterChange} options={filterOptions} />
                        <ExportOrdersPart
                            data={returns}
                            fileName="returns.xlsx"
                            label="EXPORT"
                        />
                    </div>

                    <ReturnItems data={transformedReturns} />

                    <div className="pagination">
                        <PaginationWithLinks
                            page={page}
                            pageSize={pageSize}
                            totalCount={totalCount}
                            pageSearchParam="page"
                            pageSizeSelectOptions={{
                                pageSizeSearchParam: "pageSize",
                                pageSizeOptions: [1, 2, 20],
                            }}
                        />
                    </div>
                </div>
            </div>
        </>
    );
}
