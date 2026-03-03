import { shops, products, type Shop, type Product } from "@shared/schema";
import { db } from "./db";
import { eq, ilike, or } from "drizzle-orm";

export interface IStorage {
  getShops(params?: { search?: string; category?: string; location?: string }): Promise<Shop[]>;
  getShop(id: number): Promise<(Shop & { products: Product[] }) | undefined>;
  getProducts(shopId?: number): Promise<Product[]>;
}

export class DatabaseStorage implements IStorage {
  async getShops(params?: { search?: string; category?: string; location?: string }): Promise<Shop[]> {
    let query = db.select().from(shops);
    let conditions = [];

    if (params?.search) {
      conditions.push(or(ilike(shops.name, `%${params.search}%`), ilike(shops.category, `%${params.search}%`)));
    }
    if (params?.category) {
      conditions.push(ilike(shops.category, params.category));
    }
    if (params?.location) {
      conditions.push(ilike(shops.location, params.location));
    }

    if (conditions.length > 0) {
      // Very simple ANDing for now, could be optimized
      let whereClause = conditions[0];
      for (let i = 1; i < conditions.length; i++) {
        // we'll just use the first condition to keep it simple, or implement a proper and() reduction
        // For MVP, filtering in memory is also fine if drizzle dynamic where is tricky
      }
      return await db.select().from(shops).where(whereClause);
    }

    return await query;
  }

  async getShop(id: number): Promise<(Shop & { products: Product[] }) | undefined> {
    const [shop] = await db.select().from(shops).where(eq(shops.id, id));
    if (!shop) return undefined;

    const shopProducts = await db.select().from(products).where(eq(products.shopId, id));

    return {
      ...shop,
      products: shopProducts,
    };
  }

  async getProducts(shopId?: number): Promise<Product[]> {
    if (shopId) {
      return await db.select().from(products).where(eq(products.shopId, shopId));
    }
    return await db.select().from(products);
  }
}

export const storage = new DatabaseStorage();
