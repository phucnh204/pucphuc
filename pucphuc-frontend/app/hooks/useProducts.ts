import { useQuery } from "@tanstack/react-query";
import { productApi } from "../api/productApi";


type Product = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  old_price?: number;
  discount?: number;
  image: string;
  gift?: string | null;
  gift_type?: string | null;
  brand?: { id: number; name: string } | null;
  details?: { attribute_name: string; attribute_value: string }[];
  images?: { url: string; is_main: boolean }[];
};

type ProductListResponse = {
  status: string;
  category?: string;
  total: number;
  data: Product[];
};


export const useProducts = () => {
  return useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: productApi.getAll,
  });
};

// export const useProductsByCategory = (categorySlug: string, page = 1, limit = 10) => {
//   return useQuery<Product[]>({
//     queryKey: ["products", categorySlug, page, limit],
//     queryFn: async () => {
//       const res = await productApi.getByCategory(categorySlug, page, limit);
//       return res;
//     },
//     enabled: !!categorySlug,
//     keepPreviousData: true,
//   });
// };

export const useProductsByCategory = (categorySlug: string, page = 1, limit = 10) => {
  return useQuery<Product[], Error>({
    queryKey: ["products", categorySlug, page, limit],
    queryFn: async () => await productApi.getByCategory(categorySlug, page, limit),
    enabled: !!categorySlug,
    // keepPreviousData: true, <-- loại bỏ
  });
};



export const useProductDetail = (id: number) => {
  return useQuery<Product>({
    queryKey: ["product", id],
    queryFn: () => productApi.getOne(id),
    enabled: !!id,
  });
};
