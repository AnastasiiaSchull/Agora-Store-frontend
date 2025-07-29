import { Roboto_Condensed } from 'next/font/google';
import { getTranslations } from "next-intl/server";
const robotoCondensed = Roboto_Condensed({ subsets: ['latin'], weight: ['400', '600'] });
import StoreProfile from '@/components/pages/seller-profile/StoreProfile';
import { GetNewReturns } from "@/services/returns";
import ReturnItems from "@/components/pages/seller-profile/ReturnItems";
import "@/styles/profile.css";
import "@/styles/globals.css";
import { PaginationWithLinks } from "@/components/ui/pagination/paginationWithLinks";
import PaginationClientSelect from "@/components/ui/pagination/paginationClientSelect"
import api from "@/utils/axios";
import {ReturnItem} from "@/types/seller-profile";

interface Props {
    id: number;
    page: number;
    pageSize: number;
}

async function NewReturns({ id, page, pageSize }: Props) {
    const locale = await getTranslations("AdminBusiness");

    let allNewReturns: ReturnItem[];
    const res = await api.get(`/api/return/get-new-returns-by-store/${id}`);
    allNewReturns = res.data;
    const totalCount = allNewReturns.length;

    const paginatedReturns = allNewReturns.slice((page - 1) * pageSize, page * pageSize);

    const transformedReturns = paginatedReturns.map((item) => ({
        id: item.id,
        quantity: item.quantity,
        date: item.returnDTO.returnDate,
        status: item.returnDTO.status
    }));

    return (
        <div className="main-div">
            <div className="left-section">
                <StoreProfile storeId={id} />
            </div>
            <div className="right-section">
                <h1 className={`${robotoCondensed.className}`}>{locale("newReturns")}</h1>

                <div className={"pagination-select"}>
                    <PaginationClientSelect
                        page={page}
                        pageSize={pageSize}
                        totalCount={totalCount}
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
    );
}

export default NewReturns;
