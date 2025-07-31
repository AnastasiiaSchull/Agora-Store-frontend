import {
  searchProductsByName,
  fetchAllProducts,
  searchMultilangProducts,
} from "@/services/products";
import { getTranslations } from "next-intl/server";
import SearchResultsClient from "@/components/pages/products/SearchResultsClient";
import Fuse from "fuse.js";
import { categoryMap } from "@/utils/category-map";
import api from "@/utils/axios";

type SearchParams = {
  query?: string;
  locale?: string;
  minPrice?: string;
  maxPrice?: string;
  minRating?: string;
  brands?: string | string[];
  imageSearch?: string;
};
export default async function SearchServer(props: {
  searchParams: SearchParams;
}) {
  const t = await getTranslations("Search");
  const tCategories = await getTranslations("Categories");
  const query = props.searchParams.query ?? "";
  const locale = props.searchParams.locale ?? "en";
  const mappedQuery = categoryMap[query] ?? query;

  const resultsForText = t("resultsFor");
  const noResultsText = t("noResults");
  const categoryName = tCategories.has(mappedQuery)
    ? tCategories(mappedQuery)
    : mappedQuery;

  const minPrice = parseFloat(props.searchParams.minPrice || "0");
  const maxPrice = parseFloat(props.searchParams.maxPrice || "100000");
  const minRating = Number(props.searchParams.minRating || 0);

  //фильтрация брендов
  const rawBrands = Array.isArray(props.searchParams.brands)
    ? props.searchParams.brands
    : props.searchParams.brands
    ? [props.searchParams.brands]
    : [];

  const brandIds = rawBrands
    .map((id) => parseInt(id))
    .filter((id) => !isNaN(id));

  let products: any[] = [];
  const isImageSearch = props.searchParams.imageSearch === "true";
  //Если в адрессной строке нету isImageSearch, то выполняется обычный поиск.
  //Если в адресной строке есть isImageSearch, то копмпонент SearchResultClient достанет объекты поиска из sessionStorage
  if (!isImageSearch) {
    // сначала пробуем мультиязычный поиск
    const params = new URLSearchParams({
      query: mappedQuery,
      locale,
    });
    const multilangResponse = await api.get(`/api/products/search-multilang?${params.toString()}`);
    if (multilangResponse.status !== 200) throw new Error("Multilang search failed");
    products = multilangResponse.data;

    // обычный поиск, если multilang ничего не дал
    if (!products.length) {
      const searchResponse = await api.get(`/api/products/search?name=${mappedQuery}`);
      if (searchResponse.status !== 200) {
        if (searchResponse.status === 404 || searchResponse.status === 400) {
          //нет результатов, не ошибка
          return [];
        }
        throw new Error(`Ошибка поиска продуктов: ${searchResponse.status}`);
      }
      products = searchResponse.data;
      // если ничего не найдено —fuse.js
      if (!products.length) {
        const { data: all } = await api.get("/api/products/all");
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
    }
  }

  //  фильтрация по цене, рейтингу и брендам
  products = products
    .filter(
      (p: { price: number; rating: number }) =>
        p.price >= minPrice && p.price <= maxPrice && p.rating >= minRating
    )
    .filter(
      (p: { brand?: { id: number | string } }) =>
        brandIds.length === 0 ||
        (p.brand && brandIds.includes(Number(p.brand.id)))
    );

  return (
    <SearchResultsClient
      resultsForText={resultsForText}
      noResultsText={noResultsText}
      categoryName={categoryName}
      products={products}
    />
  );
}
