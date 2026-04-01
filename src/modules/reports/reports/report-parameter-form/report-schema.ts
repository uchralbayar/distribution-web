import { z } from "zod"

export const ParameterSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  type: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  infoType: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  statusType: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  createdBy: z.string(),
  createdOn: z.string(),
  modifiedBy: z.string().nullable(),
  modifiedOn: z.string().nullable(),
})

export type ParameterResponse = z.infer<typeof ParameterSchema>
