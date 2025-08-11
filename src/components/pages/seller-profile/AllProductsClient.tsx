"use client";


import {Roboto_Condensed} from 'next/font/google';
import StoreProfile from "@/components/pages/seller-profile/StoreProfile";
import {useTranslations} from "next-intl";
import "@/styles/globals.css";
import "@/styles/profile.css";
import { useRouter, useSearchParams } from "next/navigation";
import ProductItems from "@/components/pages/seller-profile/ProductItems";
import PaginationClientSelect from "@/components/ui/pagination/paginationClientSelect";
import FiltrationPanel from "@/components/ui/FiltrationPanel";
import ExportOrdersPart from "@/components/pages/seller-profile/ExportOrdersPart";
import {PaginationWithLinks} from "@/components/ui/pagination";
import {ProductForSeller} from "@/types/seller-profile";

const robotoCondensed = Roboto_Condensed({subsets: ['latin'], weight: ['400', '600']});


interface Props {
    products: ProductForSeller[];
    page: number;
    pageSize: number;
    id: number;
    totalCount: number;
    isSellerBlocked: boolean;
}

export default function AllProductsClient({products, page, pageSize, id, totalCount, isSellerBlocked}: Props) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const filterField = searchParams.get("filterField") || "";
    const filterValue = searchParams.get("filterValue") || "";
    const locale = useTranslations("AdminBusiness");
    const handleFilterChange = (field: string, value: string) => {
        if (filterField === field && filterValue === value) return;
        const params = new URLSearchParams(searchParams.toString());
        params.set("filterField", field);
        params.set("filterValue", value);
        params.set("page", "1");

        router.push(`?${params.toString()}`);

    };

    const transformedProducts = products.map((item) => ({
        id: item.id,
        name: item.name,
        stockQuantity: item.stockQuantity,
        price: item.price,
        isAvailable: item.isAvailable,
        imagePath: item.imagePath,

    }));

    const filterOptions = [
        { value: "name", label: locale("Name") },
        { value: "status", label: locale("Status") },
        { value: "id", label: "ID" }
    ];

    return(
        <div className="main-div">
            <div className="left-section">
                <StoreProfile storeId={id}/>
            </div>
            <div className="right-section">
                <h1 className={`${robotoCondensed.className}`}>{locale("PRODUCTS")}</h1>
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
                        data={products}
                        fileName="products.xlsx"
                        label="EXPORT"
                    />
                </div>

                <ProductItems data={transformedProducts} storeId={id} isSellerBlocked={isSellerBlocked}/>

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