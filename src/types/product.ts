export interface Product {
    deliveryOptions: any;
    id: number;
    name?: string;
    description?: string;
    price: number;
    stockQuantity: number;
    rating: number;
    imagePath?: string;
    imagesUrls?: string[];
    isAvailable: boolean;
    reviewCount: number;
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
      id: number;
      name: string;
    };
    sellerId: number;
    discount?: {
      percentage: number;
    };
  }
  