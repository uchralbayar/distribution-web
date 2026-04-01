import { z } from "zod"

export const SetDistanceFormSchema = z.object({
  distance: z.string({ required_error: "Явсан км оруулаагүй байна!" }),
})

export type SetDistanceFromData = z.infer<typeof SetDistanceFormSchema>
