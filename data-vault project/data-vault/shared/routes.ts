import { z } from "zod";
import { insertSecretSchema, secrets } from "./schema";

export const api = {
  secrets: {
    list: {
      method: "GET" as const,
      path: "/api/secrets",
      responses: {
        200: z.array(z.custom<typeof secrets.$inferSelect>()),
      },
    },
    create: {
      method: "POST" as const,
      path: "/api/secrets",
      input: insertSecretSchema,
      responses: {
        201: z.custom<typeof secrets.$inferSelect>(),
        400: z.any(),
      },
    },
    delete: {
      method: "DELETE" as const,
      path: "/api/secrets/:id",
      responses: {
        204: z.void(),
        404: z.any(),
      },
    },
  },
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
