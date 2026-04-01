import { MessageFilterParams, MessageFilterSchema } from "./schema"
import { qp, write } from "@/lib/filter-params"
import { ReadonlyURLSearchParams } from "next/navigation"

export const fromUrl = (sp: ReadonlyURLSearchParams) =>
  MessageFilterSchema.parse({
    begin_date: qp.str(sp, "begin_date"),
    end_date: qp.str(sp, "end_date"),
    type: qp.str(sp, "type"),
    json_path: qp.str(sp, "json_path"),
    json_value: qp.str(sp, "json_value"),
    page: qp.int(sp, "page", 1),
    page_size: qp.int(sp, "page_size", 10),
  })

export const toUrl = (params: MessageFilterParams) => {
  const sp = new URLSearchParams()
  write.str(sp, "begin_date", params.begin_date)
  write.str(sp, "end_date", params.end_date)
  write.str(sp, "type", params.type)
  write.str(sp, "json_path", params.json_path)
  write.str(sp, "json_value", params.json_value)
  write.int(sp, "page", params.page, 1)
  write.int(sp, "page_size", params.page_size, 10)
  return sp.toString()
}

export const resetKeys: (keyof MessageFilterParams)[] = [
  "begin_date",
  "end_date",
  "type",
  "json_path",
  "json_value",
]
