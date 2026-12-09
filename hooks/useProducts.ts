import { useQuery } from "react-query";
import { baseApi } from "@/libs/api";

export interface Category {
  term_id: number;
  name: string;
  slug: string;
  term_group: number;
  term_taxonomy_id: number;
  taxonomy: string;
  description: string;
  parent: number;
  count: number;
  filter: string;
}

export interface Product {
  sizes?: Array<{
    size: string;
    image: string;
  }>;
  id: number;
  title: string;
  thumbnail: string;
  large_image: string;
  slogan: string;
  hover_color: string;
  description: string;
  fds?: string;
  zen?: string;
  aura?: string;
  boletim: string;
  boletim_spray?: string;
  category: Category[];
  recomended?: string;
  chamada: string;
  alt: string;
}

export default function useProducts() {
  return useQuery<Product[]>("products", async () => {
    const getProductsResponse = await baseApi.get<Product[]>("/produtos");

    const productsData = getProductsResponse.data;

    return productsData;
  });
}
