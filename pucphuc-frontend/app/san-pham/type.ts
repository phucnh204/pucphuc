export interface ProductDetail {
  attribute_name: string;
  attribute_value: string;
}
export interface Product {
  id: number;
  name: string;
  price: string;
  oldPrice?: string;
  discount?: number;
  image: string;
  chip?: string;
  ram?: string;
  camera?: string;
  battery?: string;
  screen?: string;
  gift?: string;

  details?: ProductDetail[];
}

export interface Props {
  categorySlug: string;
  title?: string;
}