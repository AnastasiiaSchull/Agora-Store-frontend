interface CustomerOrder {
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

interface Address {
    id: number;
    building: string;
    street: string;
    appartement: string;
    postalCode: string;
    city: string;
    countryName: string;   
}
interface ProductForBasket {
    id: number;
    name: string;
    description: string;
    price: any;
    stockQuantity: number;
    rating: number ;
    isAvailable: boolean;
    imagePath: string;
    deliveryOptions: DeliveryOption[];
}