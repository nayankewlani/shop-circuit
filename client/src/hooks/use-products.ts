import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";
import type { Product } from "@shared/schema";

export function useProducts(filters: { shopId?: number } = {}) {
  const queryParams = new URLSearchParams();
  if (filters.shopId) queryParams.set("shopId", filters.shopId.toString());

  const queryString = queryParams.toString();
  const url = `${api.products.list.path}${queryString ? `?${queryString}` : ''}`;

  return useQuery({
    queryKey: [api.products.list.path, filters],
    queryFn: async () => {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch products");
      return res.json() as Promise<Product[]>;
    }
  });
}
