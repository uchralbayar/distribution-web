import { getThisWeek } from "./date-range"
import { ReadonlyURLSearchParams } from "next/navigation"
import { z } from "zod"

const thisWeek = getThisWeek()

const schema = z.object({
  beginDate: z
    .string()
    .optional()
    .transform((str) => (str ? new Date(str) : thisWeek.from)),
  endDate: z
    .string()
    .optional()
    .transform((str) => (str ? new Date(str) : thisWeek.to)),
  searchTerm: z.string().optional(),
  searchBy: z.string().optional(),
  page: z
    .string()
    .optional()
    .transform((value) => new Number(value || 1)),
  pageSize: z
    .string()
    .optional()
    .transform((value) => new Number(value || 10)),
})

type Params = z.infer<typeof schema>

const getQueryString = (params: Params, type: "url" | "api") => {
  var query = ""

  if (type == "url") {
    if (params.beginDate && !params.endDate) {
      query = addQueryParam(query, "begin_date", params.beginDate.toLocaleDateString("en-CA"))
      query = addQueryParam(query, "end_date", params.beginDate.toLocaleDateString("en-CA"))
    } else if (
      (params.beginDate ?? thisWeek.from!).toDateString() != thisWeek.from!.toDateString() ||
      (params.endDate ?? thisWeek.to!).toDateString() != thisWeek.to!.toDateString()
    ) {
      query = addQueryParam(
        query,
        "begin_date",
        (params.beginDate ?? thisWeek.from!).toLocaleDateString("en-CA")
      )
      query = addQueryParam(query, "end_date", (params.endDate ?? thisWeek.to!).toLocaleDateString("en-CA"))
    }
    query = addQueryParam(query, "search_term", params.searchTerm)
    query = addQueryParam(query, "search_by", params.searchBy)
    query = addQueryParam(query, "page", `${params.page == 1 ? "" : params.page}`)
    query = addQueryParam(
      query,
      "page_size",
      `${params.pageSize == Number(process.env.NEXT_PUBLIC_DEFAULT_PAGE_SIZE) ? "" : params.pageSize}`
    )

    return query
  }

  if (params.beginDate && !params.endDate) {
    query = addQueryParam(query, "begin_date", params.beginDate.toLocaleDateString("en-CA"))
    query = addQueryParam(query, "end_date", params.beginDate.toLocaleDateString("en-CA"))
  } else {
    query = addQueryParam(
      query,
      "begin_date",
      (params.beginDate ?? thisWeek.from!).toLocaleDateString("en-CA")
    )
    query = addQueryParam(query, "end_date", (params.endDate ?? thisWeek.to!).toLocaleDateString("en-CA"))
  }
  query = addQueryParam(query, "search_term", params.searchTerm)
  query = addQueryParam(query, "search_by", params.searchBy)
  query = addQueryParam(query, "page", `${params.page}`)
  query = addQueryParam(query, "page_size", `${params.pageSize}`)

  return query
}

const addQueryParam = (query: string, paramName: string, paramValue?: string) =>
  query +
  `${
    paramValue && paramValue.trim() != "" && paramValue != "undefined"
      ? `${query != "" ? "&" : ""}${paramName}=${paramValue}`
      : ""
  }`

export { schema, getQueryString, addQueryParam }

export const qp = {
  str: (sp: URLSearchParams | ReadonlyURLSearchParams, k: string) => sp.get(k) ?? undefined,

  list: (sp: URLSearchParams | ReadonlyURLSearchParams, k: string) => {
    const all = "getAll" in sp ? sp.getAll(k) : []
    return all.length ? all : undefined
  },

  intList: (sp: URLSearchParams | ReadonlyURLSearchParams, k: string, opts?: { radix?: number }) => {
    const all = "getAll" in sp ? sp.getAll(k) : []
    if (!all.length) return undefined
    const radix = opts?.radix ?? 10
    const nums = all
      .map((v) => Number.parseInt(v, radix))
      .filter((n) => Number.isFinite(n)) as number[]
    return nums.length ? nums : undefined
  },

  bool: (sp: URLSearchParams | ReadonlyURLSearchParams, k: string) => {
    const v = sp.get(k)
    if (v === "true") return true
    if (v === "false") return false
    return undefined
  },

  int: (sp: URLSearchParams | ReadonlyURLSearchParams, k: string, fallback?: number) => {
    const v = sp.get(k)
    if (v == null) return fallback
    const n = Number.parseInt(v, 10)
    return Number.isFinite(n) ? n : fallback
  },
}

export const write = {
  str: (sp: URLSearchParams, k: string, v?: string) => {
    if (v && v.length) sp.set(k, v)
  },

  list: (sp: URLSearchParams, k: string, vs?: (string | number)[]) => {
    if (!vs?.length) return
    vs.forEach((v) => sp.append(k, String(v)))
  },

  bool: (sp: URLSearchParams, k: string, v?: boolean, defaultValue?: boolean) => {
    if (typeof v !== "boolean") return
    if (defaultValue !== undefined && v === defaultValue) return
    sp.set(k, String(v))
  },

  int: (sp: URLSearchParams, k: string, v?: number, defaultValue?: number) => {
    if (typeof v !== "number") return
    if (defaultValue != null && v === defaultValue) return
    sp.set(k, String(v))
  },
}
