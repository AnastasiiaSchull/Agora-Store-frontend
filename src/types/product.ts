export interface Product {
    id: number;
    name?: string;
    description?: string;
    price: number;
    stockQuantity: number;
    rating: number;
    imagePath?: string;
    imagesUrls?: string[];
    isAvailable: boolean;
    subcategory?: {
      name: string;
    };
    category?: {
      name: string;
    };
    brand?: {
      id: number;
      name: string;
    };
    store?: {
      name: string;
    };
    discount?: {
      percentage: number;
    };
  }
  