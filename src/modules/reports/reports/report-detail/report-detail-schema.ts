import { ReportParameterSchema } from "./report-parameter-schema"
import { z } from "zod"

export const ReportDetailSchema = z.object({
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
  parameters: ReportParameterSchema.array(),
})

export type ReportDetailResponse = z.infer<typeof ReportDetailSchema>
