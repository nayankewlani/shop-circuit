import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { Shop, Product } from "@shared/schema";

type ShopWithProducts = Shop & { products: Product[] };

export function useShops(filters: { search?: string, category?: string, location?: string } = {}) {
  const queryParams = new URLSearchParams();
  if (filters.search) queryParams.set("search", filters.search);
  if (filters.category) queryParams.set("category", filters.category);
  if (filters.location) queryParams.set("location", filters.location);

  const queryString = queryParams.toString();
  const url = `${api.shops.list.path}${queryString ? `?${queryString}` : ''}`;

  return useQuery({
    queryKey: [api.shops.list.path, filters],
    queryFn: async () => {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch shops");
      return res.json() as Promise<Shop[]>;
    }
  });
}

export function useShop(id: number) {
  return useQuery({
    queryKey: [api.shops.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.shops.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch shop");
      return res.json() as Promise<ShopWithProducts>;
    }
  });
}
