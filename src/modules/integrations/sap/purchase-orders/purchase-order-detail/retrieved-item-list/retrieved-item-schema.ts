import { z } from "zod"

export const RetrievedItemSchema = z.object({
  id: z.string(),
  materialId: z.number(),
  materialCode: z.string().nullable(),
  materialMeasure: z.string().nullable(),
  fromStorageSapCode: z.string().nullable(),
  fromStorageLocation: z.string().nullable(),
  toStorageSapCode: z.string().nullable(),
  toStorageLocation: z.string().nullable(),
})

export type RetrievedItemResponse = z.infer<typeof RetrievedItemSchema>
