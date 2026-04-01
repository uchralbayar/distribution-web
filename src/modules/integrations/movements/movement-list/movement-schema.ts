import { SendResponseSchema } from "../../../../types/send-response-schema"
import { z } from "zod"

const empSchema = z.object({
  id: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  divisionId: z.string(),
})

export const MovementSchema = z.object({
  id: z.string(),
  number: z.string(),
  date: z.string(),
  outcomeStorageId: z.string(),
  outcomeStorageCode: z.string(),
  outcomeStorageName: z.string(),
  incomeStorageId: z.string(),
  incomeStorageCode: z.string(),
  incomeStorageName: z.string(),
  vendorId: z.string().nullable(),
  vendorCode: z.string().nullable(),
  vendorName: z.string().nullable(),
  sapNumber: z.string().nullable(),
  purchaseOrderId: z.string().nullable(),
  purchaseOrderNumber: z.string().nullable(),
  outcomeSend: SendResponseSchema,
  outcomeSendToSap: SendResponseSchema.nullable(),
  incomeSend: SendResponseSchema,
  incomeSendToSap: SendResponseSchema.nullable(),
  differenceStatus: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  adjustOutcomeSend: SendResponseSchema.nullable(),
  adjustOutcomeSendToSap: SendResponseSchema.nullable(),
  adjustIncomeSend: SendResponseSchema.nullable(),
  adjustIncomeSendToSap: SendResponseSchema.nullable(),
  resolvedBy: empSchema.nullable(),
  approvedBy: empSchema.nullable(),
  outcomeBy: z.string().nullable(),
  incomeBy: z.string().nullable(),
})

export type MovementResponse = z.infer<typeof MovementSchema>
