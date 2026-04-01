import { z } from "zod"

export const PackageSchema = z.object({
  id: z.string(),
  number: z.string(),
  date: z.string(),
  shipmentId: z.string().nullable(),
  shipmentNumber: z.string().nullable(),
  description: z.string(),
  skuCount: z.number(),
  totalQuantity: z.number(),
  totalReturnQuantity: z.number(),
  status: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
})

export type PackageResponse = z.infer<typeof PackageSchema>
