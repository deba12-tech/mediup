import { z } from "zod";

export const stockAvailabilityFilterSchema = z.enum([
  "all",
  "in_stock",
  "limited",
  "out_of_stock",
  "unspecified",
]);

export const stockSearchFilterSchema = z.object({
  query: z.string().max(120).default(""),
  availability: stockAvailabilityFilterSchema.default("all"),
});

export type StockAvailabilityFilter = z.infer<
  typeof stockAvailabilityFilterSchema
>;
export type StockSearchFilter = z.infer<typeof stockSearchFilterSchema>;

