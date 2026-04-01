import { z } from "zod"

export const ReportSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  path: z.string(),
  viewOrder: z.number(),
  isPreview: z.boolean(),
  createdBy: z.string(),
  createdOn: z.string(),
  modifiedBy: z.string().nullable(),
  modifiedOn: z.string().nullable(),
})

export type ReportResponse = z.infer<typeof ReportSchema>
