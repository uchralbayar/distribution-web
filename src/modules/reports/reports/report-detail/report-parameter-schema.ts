import { z } from "zod"

export const ReportParameterSchema = z.object({
  id: z.string(),
  parameterId: z.string(),
  parameterName: z.string(),
  viewOrder: z.number(),
  path: z.string(),
  value: z.string(),
  type: z.string(),
})

export type ReportParameterResponse = z.infer<typeof ReportParameterSchema>
