import { describe, expect, it } from "vitest";
import {
  createItemSchema,
  listItemsQuerySchema,
  updateStatusSchema,
} from "../src/validators/itemValidator.js";

const validItem = {
  title: "Black USB Charger",
  description: "A black USB-C charger was left near the library entrance.",
  type: "LOST",
  category: "ELECTRONICS",
  location: "Central Library",
  occurredAt: "2026-12-19",
  contactNote: "Please contact the campus help desk.",
};

describe("item validation", () => {
  it("accepts a valid lost-item report", () => {
    expect(createItemSchema.safeParse(validItem).success).toBe(true);
  });

  it("rejects a report with a title that is too short", () => {
    const result = createItemSchema.safeParse({ ...validItem, title: "TV" });
    expect(result.success).toBe(false);
  });

  it("accepts a found-item report with the same item fields", () => {
    expect(createItemSchema.safeParse({ ...validItem, type: "FOUND" }).success).toBe(true);
  });

  it("applies defaults to list pagination", () => {
    const result = listItemsQuerySchema.safeParse({});
    expect(result.success).toBe(true);
    expect(result.data).toMatchObject({ page: 1, limit: 12 });
  });

  it("rejects an unsupported status", () => {
    expect(updateStatusSchema.safeParse({ status: "MISSING" }).success).toBe(false);
  });
});
