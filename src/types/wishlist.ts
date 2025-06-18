import {Product} from "@/types/product";

export interface ProductWishlist {
  productId: number;
  dateAdded: string; 
  product?: Product;
}

export interface Wishlist {
  id: number;
  name: string;
  dateAdded?: string; 
  customer?: any; 
  productIds?: number[];
  products: Product[];
  productWishlists: ProductWishlist[]; 
}
