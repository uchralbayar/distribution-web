import { DeliverySchema } from "./delivery-list/delivery-schema"
import { PackageSchema } from "./package-list/package-schema"
import { ShipmentSchema } from "./shipment-list/shipment-schema"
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
  status: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  totalVolume: z.number(),
  totalTonnage: z.number(),
  totalRealVolume: z.number(),
  totalRealTonnage: z.number(),
  createdBy: z.string(),
  createdOn: z.string(),
  modifiedBy: z.string().nullable(),
  modifiedOn: z.string().nullable(),
  packages: PackageSchema.array(),
  shipments: ShipmentSchema.array(),
  deliveries: DeliverySchema.array(),
  hasSupportStaff: z.boolean(),
  supportStaffCount: z.string(),
})

export type DistributeResponse = z.infer<typeof DistributeSchema>
