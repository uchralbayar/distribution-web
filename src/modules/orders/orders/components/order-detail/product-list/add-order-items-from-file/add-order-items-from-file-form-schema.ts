import { z } from "zod"

export const AddOrderItemsFromFileFormSchema = z.object({
  file: z
    .instanceof(File, { message: "Файл сонгоно уу" })
    .refine((file) => file.type === "text/plain", "Зөвхөн .txt файл оруулна уу"),
})

export type AddOrderItemsFromFileRequest = z.infer<typeof AddOrderItemsFromFileFormSchema>
