import { z } from "zod"

export const MessageFilterSchema = z.object({
  begin_date: z.string().optional(),
  end_date: z.string().optional(),
  type: z.string().optional(),
  json_path: z.string().optional(),
  json_value: z.string().optional(),
  page: z.number(),
  page_size: z.number(),
})

export type MessageFilterParams = z.infer<typeof MessageFilterSchema>
