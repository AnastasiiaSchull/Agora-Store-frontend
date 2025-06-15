interface ProductWishlist {
  productId: number;
  dateAdded: string; 
  product?: Product;
}

interface Wishlist {
  id: number;
  name: string;
  dateAdded?: string; 
  customer?: any; 
  productIds?: number[];
  products: Product[];
  productWishlists: ProductWishlist[]; 
}
