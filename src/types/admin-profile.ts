import { Product } from "./product";

export type Category = {
  id: number;
  name: string;
};
export type Subcategory = {
  id: number;
  name: string;
  categoryId: number;
};

export type Brand = {
  id: number;
  name: string;
};

export type Discount = {
  id: number;
  name: string;
  percentage: number;
  type: number;
  startDate: string;
  endDate: string;
  categories?: Category[];
  subcategories?: Subcategory[];
  brands?: Brand[];
  products?: Product[];
  allProducts: boolean;
};
