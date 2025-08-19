import {Roboto_Condensed} from "next/font/google";
import {GetProductsBySeller} from "@/services/products";
import "@/styles/globals.css";
import "@/styles/profile.css";
import {GetFiltredOrders} from "@/services/order";
import AllProductsClient from "@/components/pages/seller-profile/AllProductsClient";
import {ProductForSeller, Seller} from "@/types/seller-profile";
import api from "@/utils/axios";
const robotoCondensed = Roboto_Condensed({subsets: ['latin'], weight: ['400', '600']});


type AllProductsProps = {
    params: { id: string };
    searchParams?: {
        page?: string;
        pageSize?: string;
        filterField?: string;
        filterValue?: string;
    };
};

async function AllProducts({ params, searchParams }: AllProductsProps) {

    const page = parseInt(searchParams?.page || "1");
    const pageSize = parseInt(searchParams?.pageSize || "10");
    const filterField = searchParams?.filterField || "";
    const filterValue = (searchParams?.filterValue || "").toLowerCase();
    let data: ProductForSeller[] = [];
    if (filterValue == "") {
        const response = await api.get(`/api/products/get-all-by-store/${parseInt(params.id)}`);
        data = response.data;
    }
    if (filterValue != "") {
        const res = await api.get(`/api/products/get-filtered-products-by-store/id=${parseInt(params.id)}&filterField=${filterField}&filterValue=${filterValue}`);
        data = res.data;
    }
    const responce = await api.get(`/api/sellers/${params.id}`);
    let seller:Seller;
    seller = responce.data;


    const paginatedProducts = data.slice((page - 1) * pageSize, page * pageSize);


    return (
        <AllProductsClient
            id={parseInt(params.id)}
            page={page}
            pageSize={pageSize}
            products={paginatedProducts}
            totalCount={data.length}
            isSellerBlocked={seller.isBlocked}
        />
    );
}

export default AllProducts;