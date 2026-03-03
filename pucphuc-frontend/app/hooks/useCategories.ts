
import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../libs/axiosConfig";


export interface Category {
  id: number;
  name: string;
  slug: string;
  icon?: string;
  isActive?: boolean;
  products: any[];
}

export const useCategories = () => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async (): Promise<Category[]> => {
      const res = await axiosInstance.get("/categories");
      return res.data;
    },
  });
};
