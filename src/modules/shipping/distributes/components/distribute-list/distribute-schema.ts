import { z } from "zod"

export const DistributeSchema = z.object({
  id: z.string(),
  number: z.string(),
  date: z.string(),
  transportId: z.string(),
  transportNumber: z.string(),
  transportDriver: z.string(),
  transportModel: z.string(),
  transportVolume: z.number(),
  transportTonnage: z.number(),
  distributorId: z.string(),
  distributorName: z.string(),
  packageCount: z.number(),
  shipmentCount: z.number(),
  deliveryCount: z.number(),
  status: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  totalQuantity: z.number(),
  totalReturnQuantity: z.number(),
  totalVolume: z.number(),
  totalTonnage: z.number(),
  totalRealVolume: z.number(),
  totalRealTonnage: z.number(),
  createdBy: z.string(),
  createdOn: z.string(),
  modifiedBy: z.string().nullable(),
  modifiedOn: z.string().nullable(),
  hasSupportStaff: z.boolean(),
  supportStaffCount: z.number(),
})

export type DistributeResponse = z.infer<typeof DistributeSchema>
