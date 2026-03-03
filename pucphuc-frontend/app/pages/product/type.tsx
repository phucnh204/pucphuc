export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface Brand {
  id: number;
  name: string;
}

// export interface Product {
//   id: number;
//   name: string;
//   price: string;
//   old_price?: number;
//   image: string | null;
//   category: Category;
//   brand: Brand | null;
//   description?: string | null;
//   quantity: number;
//   imported_at: string;
//   imported_by: { id: number; name: string } | null;
//   isActive?: boolean;
// }
export interface ProductDetail {
  attribute_name: string;
  attribute_value: string;
}

export interface Product {
  id: number;
  name: string;
  price: string;
  old_price?: number;
  image: string | null;
  category: Category;
  brand: Brand | null;
  description?: string | null;
  quantity: number;
  imported_at: string;
  imported_by: { id: number; name: string } | null;
  isActive?: boolean;
  serial_number?: string;
  imei?: string;

  details?: ProductDetail[];
}
