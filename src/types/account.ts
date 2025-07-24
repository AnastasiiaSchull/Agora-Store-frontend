import {DeliveryOption} from "@/types/seller-profile";

export interface CustomerOrder {
  id: number;  
  userName: string;
  userSurname: string;  
  userAddress: Address;
  orderNumber: number;
  productId: number;
  productName: string;
  productDescription: string;
  productImage: string;
  sellerId: number;
  storeName: string;
  status: string;
  priceAtMoment: number;
  quantity: number;  
  date: string;  
}

export interface Address {
    id: number;
    building: string;
    street: string;
    appartement: string;
    postalCode: string;
    city: string;
    countryName: string;   
}
export interface ProductForBasket {
    id: number;
    name: string;
    description: string;
    price: any;
    discountedPrice: any;
    stockQuantity: number;
    rating: number ;
    isAvailable: boolean;
    imagePath: string;
    deliveryOptions: DeliveryOption[];
}
export interface ProductForCheckout {
    id: number;
    name: string;
    price: any;
    quantity: number;
    isAvailable: boolean;
    imagePath: string;
    deliveryOption: DeliveryOption;
    storeName: string;
}

export interface Cart  {
    productId: number;
    deliveryOptionId: number;
    quantity: number;
    deliveryPrice: number;
}

export interface GiftCard {
    id: number;
    code: string;
    balance: number;
    expirationDate: number;
    customerId: number;

}