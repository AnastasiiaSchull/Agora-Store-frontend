export interface Product {
    id: number;
    name?: string;
    description?: string;
    price: number;
    stockQuantity: number;
    rating: number;
    imagesPath?: string;
    isAvailable: boolean;
    subcategory?: {
      name: string;
    };
    category?: {
      name: string;
    };
    brand?: {
      name: string;
    };
    store?: {
      name: string;
    };
    discount?: {
      percentage: number;
    };
  }
  