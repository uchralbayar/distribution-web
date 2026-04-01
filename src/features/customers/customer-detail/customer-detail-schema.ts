import { PointSchema } from "./point-list/point-schema"
import { AddressTypeSchema } from "@/features/addresses2/types/address-type"
import { z } from "zod"

export const CustomerDetailSchema = z.object({
  id: z.string(),
  code: z.string(),
  name: z.string(),
  parentName: z.string(),
  registryNumber: z.string(),
  phones: z.array(z.string()),
  regionId: z.string(),
  regionCode: z.string(),
  regionName: z.string(),
  groupId: z.string(),
  groupCode: z.string(),
  groupName: z.string(),
  address: AddressTypeSchema,
  latitude: z.number(),
  longitude: z.number(),
  isDeleted: z.boolean(),
  createdBy: z.string(),
  createdOn: z.string(),
  modifiedBy: z.string().nullable(),
  modifiedOn: z.string().nullable(),
  points: PointSchema.array(),
})

export type CustomerDetailResponse = z.infer<typeof CustomerDetailSchema>
