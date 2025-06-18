import {ProductForSeller} from "@/types/seller-profile";
import type { Product } from "@/types/product";
import {Cart, ProductForBasket, ProductForCheckout} from "@/types/account";

export async function searchProductsByName(name: string) {
    const response = await fetch(`http://localhost:5193/api/products/search?name=${name}`);
  
    if (!response.ok) {
      if (response.status === 404 || response.status === 400) {
        //нет результатов, не ошибка
        return [];
      }
      throw new Error(`Ошибка поиска продуктов: ${response.status}`);
    } 
    return await response.json();
  }
  
  export  const fetchAllProducts = async () => {
    const response = await fetch("http://localhost:5193/api/products/all");
    if (!response.ok) throw new Error("Не удалось получить все товары");
    return await response.json();
  };

export async function GetProductsBySeller(id: number): Promise<ProductForSeller[]> {
    try {

        const response = await fetch(`http://localhost:5193/api/products/get-all-by-seller/${id}`);

        if (!response.ok) {
            throw new Error("Failed to fetch");
        }
        const data = await response.json();
        return data;

    } catch (error) {
        console.error("Error fetching stores:", error);
        return [];
    }
}

export async function fetchBrands() {
  const response = await fetch("http://localhost:5193/api/brands");

  if (!response.ok) {
    throw new Error(`Error fetching brands: ${response.status}`);
  }

  return await response.json();
}


export async function fetchBrandsBySubcategoryOrCategory(subcategoryId?: number, categoryId?: number) {
  const params = new URLSearchParams();
  if (subcategoryId !== undefined) params.append("subcategoryId", subcategoryId.toString());
  if (categoryId !== undefined) params.append("categoryId", categoryId.toString());

  const response = await fetch(`http://localhost:5193/api/brands/by-subcategory-or-category?${params.toString()}`);

  if (!response.ok) throw new Error("Error fetching brands");
  return await response.json();
}


export async function GetProduct(id: string): Promise<Product> {
    const response = await fetch(`http://localhost:5193/api/products/details/${id}`);

    if (!response.ok) {
        throw new Error("Failed to fetch");
    }
    const data = await response.json();

    return data;
}


export async function GetProductForSeller(id: string): Promise<ProductForSeller> {
    const response = await fetch(`http://localhost:5193/api/products/details/${id}`);

    if (!response.ok) {
        throw new Error("Failed to fetch");
    }
    const data = await response.json();

    return data;
}

export async function createFile(url: string){
    let response = await fetch(url);
    let data = await response.blob();
    let metadata = {
        type: 'image/jpeg'
    };
    let file = new File([data], "test.jpg", metadata);
    return file;
}
export async function GetProductsByIds(ids: number[]): Promise<ProductForBasket[]> {
    try {
        console.log("IDS", ids);
        const response = await fetch('http://localhost:5193/api/products/get-by-ids/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(ids)
        });

        if (!response.ok) {
            throw new Error(response.statusText);
        }
        const data = await response.json();
        console.log(data);
        return data;

    } catch (error) {
        console.error("Error fetching stores:", error);
        return [];
    }
}

export async function GetProductsByIdsForCheckout(cart: Cart[]): Promise<ProductForCheckout[]> {
    try {
        const response = await fetch('http://localhost:5193/api/products/get-by-ids-for-checkout/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(cart)
        });

        if (!response.ok) {
            throw new Error(response.statusText);
        }
        const data = await response.json();
        console.log(data);
        return data;

    } catch (error) {
        console.error("Error fetching stores:", error);
        return [];
    }
}

export async function getSimilarProducts(productId: number): Promise<Product[]> {
  const res = await fetch(`http://localhost:5193/api/products/similar/${productId}`);
  if (!res.ok) throw new Error("Error fetching similar products");
  return await res.json();
}





export async function getRecommendedProducts(
  queries: string[],
  basketIds: number[]
): Promise<Product[]> {
  const response = await fetch("http://localhost:5193/api/products/recommendations", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ queries, basketIds }),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch recommended products");
  }

  const data = await response.json();
  return data;
}

export async function searchMultilangProducts(query: string, locale: string) {
  const params = new URLSearchParams({ query, locale });
  const res = await fetch(`http://localhost:5193/api/products/search-multilang?${params.toString()}`);

  if (!res.ok) throw new Error("Multilang search failed");
  return await res.json();
}