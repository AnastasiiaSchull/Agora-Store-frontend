import {Address} from "@/types/account";

export interface ChartData {
    dayOfWeek: string;
    quantityOfSales: number;
}
export interface InfoAbtStoresData {
    storeName: string;
    totalOrders: number;
    totalRevenue: number;
}
export interface MonthyRevenue {
    date: string;
    thisMonth: number;
    lastMonth: number;
}
export interface SalesByCategory {
    categoryName: string;
    quantityOfSales: number;
}



export interface Review {
    userName: string;
    userSurname: string;
    date: string;
    comment: string;
    rating: string;
  }

export interface OrderItem {
    id: number;
    date: string;
    quantity: number;
    priceAtMoment: number;
    status: string;
    productDTO: {
        name: string;
    };

}
export interface OrderItemFull {
    id: number;
    date: string;
    quantity: number;
    priceAtMoment: number;
    status: string;
    productDTO: ProductForSeller;
    orderDTO: Order;
    shippingDTO: Shipping;

}

export interface ReturnItem {
    id: number;
    date: string;
    quantity: number;
    status: string;
    returnDTO: {
        returnDate: string;
        status: string;
    };
}

export interface ReturnItemDetails {
  returnItemId: number;
  returnDate: string | null;
  reason: string | null;
  status: string;
  returnId: number;

  productImage: string | null;
  productName: string | null;

  orderItemId: number | null;
  orderDate: string | null;
  price: number | null;

  userName: string | null;
  userSurname: string | null;

  building: string | null;
  appartement: string | null;
  street: string | null;
  city: string | null;
  country: string | null;

  telephone: string | null;
  email: string | null;
}


export interface ProductForSeller {
    id: number;
    name: string;
    description: string;
    price: any;
    stockQuantity: number;
    rating: number ;
    imagesPath: string;
    isAvailable: boolean;
    imagePath: string;
    brandId: number;
    categoryId: number;
    subcategoryId: number;
    imagesUrls: string[];
    images: File[];
}

export interface Order {
    id: number;
    totalPrice: number;
    customerDTO: Customer;
}
export interface Customer {
    id: number;
    userDTO: User;

}
export interface User {
    id: number;
    name: string;
    surname: string;
    email: string;
    phoneNumber: string;
}
export interface Shipping {
    id: number;
    status: string;
    trackingNumber: string;
    deliveryOptionsDTO: DeliveryOption;
    addressDTO: Address;
    arrivingDate: string;
}
export interface DeliveryOption {
    id: number;
    type: string;
    price: number;
    estimatedDays: string;

}
// interface AddressWithUser {
//     id: number;
//     building: string;
//     street: string;
//     appartement: string;
//     postalCode: string;
//     city: string;
//     countryName: string;
//     userDTO: User;
// }

export interface TotalStatisticsGeneral {
    totalProducts: number;
    totalOrderItems:number;
    totalRevenue: string;
    totalCustomers: number;
    rating: number;

}

export interface Seller {
    id: number;
    rating: number;
    userDTO: User;
    isBlocked: boolean;
}