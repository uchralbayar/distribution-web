import { CreateDivisionRequest } from "../contracts/CreateDivisionRequest"
import { DivisionResponse } from "../contracts/DivisionResponse"
import { DivisionSummaryResponse } from "../contracts/DivisionSummaryResponse"
import { GetDivisionsRequest } from "../contracts/GetDivisionsRequest"
import { GetLookupDivisionsByIdsRequest } from "../contracts/GetLookupDivisionsByIdsRequest"
import { GetLookupDivisionsRequest } from "../contracts/GetLookupDivisionsRequest"
import { LookupDivisionResponse } from "../contracts/LookupDivisionResponse"
import { UpdateDivisionRequest } from "../contracts/UpdateDivisionRequest"
import { routes } from "./routes"
import { PageResult } from "@/components/lookup"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"

export const DivisionsApi = {
  // crud
  get: async (request: GetDivisionsRequest) => {
    const { data } = await api.get<PagedData<DivisionSummaryResponse>>(routes.get(), {
      params: request,
    })
    return data
  },

  getById: async (id: string) => {
    const { data } = await api.get<DivisionResponse>(routes.getById(id))
    return data
  },

  create: async (request: CreateDivisionRequest) => await api.post(routes.create(), request),

  update: async (id: string, request: UpdateDivisionRequest) => await api.put(routes.update(id), request),

  delete: async (id: string) => await api.delete(routes.delete(id)),

  restore: async (id: string) => await api.put(routes.restore(id)),

  // lookup
  getLookup: async ({ searchTerm, cursor, pageSize, extra }: GetLookupDivisionsRequest) => {
    const { data } = await api.get<PageResult<LookupDivisionResponse>>(routes.getLookup(), {
      params: { search_term: searchTerm || "", cursor, page_size: pageSize, ...(extra ?? {}) },
    })
    return {
      ...data,
      items: data.items.map((item) => ({ ...item, label: `${item.code} - ${item.name}` })),
    }
  },

  getLookupByIds: async ({ ids, extra }: GetLookupDivisionsByIdsRequest) => {
    const { data } = await api.post<LookupDivisionResponse[]>(routes.getLookup(), {
      ids,
      ...(extra ?? {}),
    })
    return data.map((item) => ({ ...item, label: `${item.code} - ${item.name}` }))
  },
}
