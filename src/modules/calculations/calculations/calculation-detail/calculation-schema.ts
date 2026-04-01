import { DeliverySchema } from "./delivery-list/delivery-schema"
import { DistributeSchema } from "./distribute-list/distribute-schema"
import { InvoiceSchema } from "./invoice-list/invoice-schema"
import { PackageSchema } from "./package-list/package-schema"
import { ShipmentSchema } from "./shipment-list/shipment-schema"
import { z } from "zod"

export const CalculationSchema = z.object({
  id: z.string(),
  number: z.string(),
  date: z.string(),
  description: z.string(),
  status: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  createdBy: z.string(),
  createdOn: z.string(),
  modifiedBy: z.string().nullable(),
  modifiedOn: z.string().nullable(),
  distributes: DistributeSchema.array(),
  packages: PackageSchema.array(),
  deliveries: DeliverySchema.array(),
  invoices: InvoiceSchema.array(),
  shipments: ShipmentSchema.array(),
})

export type CalculationResponse = z.infer<typeof CalculationSchema>
