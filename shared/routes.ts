import { z } from 'zod';
import { shops, products } from './schema';

export const errorSchemas = {
  notFound: z.object({ message: z.string() }),
  internal: z.object({ message: z.string() }),
};

export const api = {
  shops: {
    list: {
      method: 'GET' as const,
      path: '/api/shops' as const,
      input: z.object({
        location: z.string().optional(),
        search: z.string().optional(),
        category: z.string().optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof shops.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/shops/:id' as const,
      responses: {
        200: z.custom<typeof shops.$inferSelect & { products: typeof products.$inferSelect[] }>(),
        404: errorSchemas.notFound,
      },
    },
  },
  products: {
    list: {
      method: 'GET' as const,
      path: '/api/products' as const,
      input: z.object({
        shopId: z.coerce.number().optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof products.$inferSelect>()),
      },
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
