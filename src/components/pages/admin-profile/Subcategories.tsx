import AdminProfile from "@/components/pages/admin-profile/AdminProfile";
import SubcategoriesClient from "@/components/pages/admin-profile/SubcategoriesClient";
import { fetchSubcategories } from "@/services/categories";
import { PaginationWithLinks } from "@/components/ui/pagination/paginationWithLinks";
import PaginationClientSelect from "@/components/ui/pagination/paginationClientSelect"

type SubcategoriesSearchParams = {
    page?: string;
    pageSize?: string;
};

export default async function SubcategoriesPage(props: {
    searchParams: SubcategoriesSearchParams
}) {
    const searchParams = props.searchParams;
    const subcategories = await fetchSubcategories();
    const page = parseInt(searchParams?.page || "1");
    const pageSize = parseInt(searchParams?.pageSize || "10");
    const totalCount = subcategories.length;
    const paginatedSubcategories = subcategories.slice((page - 1) * pageSize, page * pageSize);

    return (
        <div className="subcategory-wrapper">
            <div className="sidebar">
                <AdminProfile />
            </div>

            <div className="content-subcategory">
                <h1 className="subcategory-title">SUBCATEGORY</h1>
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
