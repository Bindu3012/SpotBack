import { z } from "zod";
import { ITEM_CATEGORIES, ITEM_STATUSES, ITEM_TYPES } from "../models/Item.js";

const occurredAtSchema = z
  .string()
  .trim()
  .min(1, "Date lost or found is required")
  .refine((value) => !Number.isNaN(Date.parse(value)), {
    message: "Please provide a valid date",
  });

export const createItemSchema = z
  .object({
    title: z.string().trim().min(3).max(80),
    description: z.string().trim().min(10).max(500),
    type: z.enum(ITEM_TYPES),
    category: z.enum(ITEM_CATEGORIES),
    location: z.string().trim().min(2).max(100),
    occurredAt: occurredAtSchema,
    contactNote: z.string().trim().max(160).optional().default(""),
  })
  .strict();

export const updateStatusSchema = z
  .object({
    status: z.enum(ITEM_STATUSES),
  })
  .strict();

export const listItemsQuerySchema = z
  .object({
    type: z.enum(ITEM_TYPES).optional(),
    status: z.enum(ITEM_STATUSES).optional(),
    category: z.enum(ITEM_CATEGORIES).optional(),
    search: z.string().trim().max(80).optional(),
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(50).default(12),
  })
  .strict();
