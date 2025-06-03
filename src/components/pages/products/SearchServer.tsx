import {searchProductsByName, fetchAllProducts} from "@/services/products";
import {getTranslations} from "next-intl/server";
import SearchResultsClient from "@/components/pages/products/SearchResultsClient";
import Fuse from "fuse.js";
import {categoryMap} from "@/utils/category-map";

export default async function SearchServer({searchParams}: {
    searchParams: {
        query?: string;
        minPrice?: string;
        maxPrice?: string;
        minRating?: string;
        brands?: string | string[];
        imageSearch?: string;
    };
}) {
    const t = await getTranslations("Search");
    const tCategories = await getTranslations("Categories");
    const query = searchParams.query ?? "";
    const mappedQuery = categoryMap[query] ?? query;

    const resultsForText = t("resultsFor");
    const noResultsText = t("noResults");
    const categoryName = tCategories.has(mappedQuery) ? tCategories(mappedQuery) : mappedQuery;

    const minPrice = parseFloat(searchParams.minPrice || "0");
    const maxPrice = parseFloat(searchParams.maxPrice || "100000");
    const minRating = Number(searchParams.minRating || 0);

    let products: any[] = [];
    const isImageSearch = searchParams.imageSearch === "true";
    //Если в адрессной строке нету isImageSearch, то выполняется обычный поиск.
    //Если в адресной строке есть isImageSearch, то копмпонент SearchResultClient достанет объекты поиска из sessionStorage
    if (!isImageSearch) {
        // фильтрация брендов
        const rawBrands = Array.isArray(searchParams.brands)
            ? searchParams.brands
            : searchParams.brands
                ? [searchParams.brands]
                : [];

        const brandIds = rawBrands
            .map((id) => parseInt(id))
            .filter((id) => !isNaN(id));


        // сначала обычный поиск
        products = await searchProductsByName(mappedQuery);
        // если ничего не найдено —fuse.js
        if (!products.length) {
            const all = await fetchAllProducts();
            const fuse = new Fuse(all, {
                keys: ["name", "brand.name", "subcategory.name", "category.name"],
                includeScore: true,
                threshold: 0.5,
                distance: 500,
                ignoreLocation: true,
                ignoreFieldNorm: true,
            });

            // пробуем как есть
            let fuseResults = fuse.search(mappedQuery);

            // если не найдено —  версия без пробелов
            if (!fuseResults.length && mappedQuery.includes(" ")) {
                const queryWithoutSpaces = mappedQuery.replace(/\s+/g, "");
                fuseResults = fuse.search(queryWithoutSpaces);
            }
            console.log("search for:", mappedQuery);
            console.log("res:", fuseResults);

            products = fuseResults.map((r) => r.item);
        }

        console.log("selected brand IDs:", brandIds);
        console.log("product brand IDs:", products.map((p) => p.brand?.id));

        //  фильтрация по цене, рейтингу и брендам
        products = products.filter(
            (p: { price: number; rating: number }) =>
                p.price >= minPrice &&
                p.price <= maxPrice &&
                p.rating >= minRating
        )
            .filter((p: { brand?: { id: number | string } }) =>
                brandIds.length === 0 || (p.brand && brandIds.includes(Number(p.brand.id)))
            );
    }


    return (
        <SearchResultsClient
            resultsForText={resultsForText}
            noResultsText={noResultsText}
            categoryName={categoryName}
            products={products}
        />
    );
}
