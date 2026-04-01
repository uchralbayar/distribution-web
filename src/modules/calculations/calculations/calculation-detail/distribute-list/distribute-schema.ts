import { z } from "zod"

export const DistributeSchema = z.object({
  id: z.string(),
  number: z.string(),
  date: z.string(),
  transportId: z.string(),
  transportDriverId: z.string(),
  transportNumber: z.string().array(),
  transportDriver: z.string(),
  transportModel: z.string(),
  transportVolume: z.string(),
  distributorId: z.string(),
  distributorName: z.string(),
  status: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  totalVolume: z.number(),
  isChoose: z.boolean(),
})

export type DeliveryResponse = z.infer<typeof DistributeSchema>
