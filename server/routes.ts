import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { db } from "./db";
import { shops, products } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.shops.list.path, async (req, res) => {
    try {
      const search = req.query.search as string | undefined;
      const category = req.query.category as string | undefined;
      const location = req.query.location as string | undefined;
      
      const shopsList = await storage.getShops({ search, category, location });
      res.json(shopsList);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get(api.shops.get.path, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid shop ID" });
      }

      const shop = await storage.getShop(id);
      if (!shop) {
        return res.status(404).json({ message: "Shop not found" });
      }
      
      res.json(shop);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get(api.products.list.path, async (req, res) => {
    try {
      const shopIdStr = req.query.shopId as string | undefined;
      const shopId = shopIdStr ? parseInt(shopIdStr) : undefined;
      
      const productsList = await storage.getProducts(shopId);
      res.json(productsList);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Seed data on startup
  seedDatabase().catch(console.error);

  return httpServer;
}

async function seedDatabase() {
  const existingShops = await db.select().from(shops);
  if (existingShops.length === 0) {
    console.log("Seeding database with initial data...");
    
    // Create shops
    const seededShops = await db.insert(shops).values([
      {
        name: "Vijay SuperMart",
        location: "Pedgadi",
        rating: "4.8",
        reviewCount: 320,
        imageUrl: "https://images.unsplash.com/photo-1578916171728-46686eac8d58",
        whatsappNumber: "1234567890",
        category: "Groceries"
      },
      {
        name: "Sai Footwear",
        location: "Pedgadi",
        rating: "4.5",
        reviewCount: 150,
        imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
        whatsappNumber: "0987654321",
        category: "Footwear"
      },
      {
        name: "Lakshmi Electronics",
        location: "Pedgadi",
        rating: "4.2",
        reviewCount: 100,
        imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
        whatsappNumber: "1122334455",
        category: "Electronics"
      },
      {
        name: "Apollo Pharmacy",
        location: "Pedgadi",
        rating: "4.9",
        reviewCount: 500,
        imageUrl: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88",
        whatsappNumber: "5544332211",
        category: "Pharmacy"
      }
    ]).returning();

    // Create products for Groceries
    if (seededShops[0]) {
      await db.insert(products).values([
        {
          shopId: seededShops[0].id,
          name: "Fortune Basmati Rice (5kg)",
          price: 950,
          originalPrice: 1100,
          imageUrl: "https://images.unsplash.com/photo-1586201375761-83865001e31c",
          category: "Grocery Items"
        },
        {
          shopId: seededShops[0].id,
          name: "Fresh Veggies Combo",
          price: 299,
          originalPrice: 350,
          imageUrl: "https://images.unsplash.com/photo-1540420773420-3366772f4999",
          category: "Vegetables"
        },
        {
          shopId: seededShops[0].id,
          name: "Fresh Milk 1 Litre",
          price: 60,
          imageUrl: "https://images.unsplash.com/photo-1550583724-b2692b85b150",
          category: "Dairy"
        },
        {
          shopId: seededShops[0].id,
          name: "Aashirvaad Atta (10kg)",
          price: 450,
          originalPrice: 500,
          imageUrl: "https://images.unsplash.com/photo-1627909308678-7b9415494191",
          category: "Grocery Items"
        },
        {
          shopId: seededShops[0].id,
          name: "Tata Tea Gold (500g)",
          price: 250,
          originalPrice: 280,
          imageUrl: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cbf9",
          category: "Beverages"
        }
      ]);
    }
    
    // Create products for Electronics
    if (seededShops[2]) {
      await db.insert(products).values([
        {
          shopId: seededShops[2].id,
          name: "Wireless Earbuds",
          price: 1500,
          originalPrice: 2500,
          imageUrl: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df",
          category: "Accessories"
        }
      ]);
    }

    console.log("Database seeded successfully!");
  }
}
