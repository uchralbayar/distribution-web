import { z } from "zod"

export const SetVolumeFormSchema = z.object({
  volume: z.string({ required_error: "Эзлэхүүн оруулаагүй байна!" }),
})

export type SetVolumeFromData = z.infer<typeof SetVolumeFormSchema>
