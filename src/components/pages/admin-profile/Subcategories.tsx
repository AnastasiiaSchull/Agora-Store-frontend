import AdminProfile from "@/components/pages/admin-profile/AdminProfile";
import SubcategoriesClient from "@/components/pages/admin-profile/SubcategoriesClient";
import { fetchSubcategories } from "@/services/categories";
import { PaginationWithLinks } from "@/components/ui/pagination/paginationWithLinks";
import PaginationClientSelect from "@/components/ui/pagination/paginationClientSelect"
import "@/styles/profile.css";
import {getTranslations} from 'next-intl/server';
import api from "@/utils/axios";

type SubcategoriesSearchParams = {
    page?: string;
    pageSize?: string;
};

export default async function SubcategoriesPage(props: {
    searchParams: SubcategoriesSearchParams
}) {
    const searchParams = props.searchParams;
    const response = await api.get("/api/subcategories");
    if (response.status !== 200) throw new Error("ошибка при получении подкатегории");
    const subcategories = response?.data;
    const page = parseInt(searchParams?.page || "1");
    const pageSize = parseInt(searchParams?.pageSize || "10");
    const totalCount = subcategories.length;
    const paginatedSubcategories = subcategories.slice((page - 1) * pageSize, page * pageSize);
    const locale = await getTranslations('AdminPanel');

    return (
        <div className="main-div">
            <div className="left-section">
                <div className="sidebar">
                    <AdminProfile />
                </div>
            </div>
            <div className="right-section content-subcategory">
                <h1 className="subcategory-title">{locale('SUBCATEGORY')}</h1>
                <div className={"pagination-select"}>
                    <PaginationClientSelect
                        page={page}
                        pageSize={pageSize}
                        totalCount={totalCount}
                    />
                </div>
                <SubcategoriesClient subcategories={paginatedSubcategories} />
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
