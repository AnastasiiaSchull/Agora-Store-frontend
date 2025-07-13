import { Product } from "./product";

type Category = {
  id: number;
  name: string;
};
type Subcategory = {
  id: number;
  name: string;
  categoryId: number;
};

type Brand = {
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
