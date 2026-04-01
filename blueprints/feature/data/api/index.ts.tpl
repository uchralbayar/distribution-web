import { Create__Entity__Request } from "../contracts/Create__Entity__Request"
import { __Entity__Response } from "../contracts/__Entity__Response"
import { __Entity__SummaryResponse } from "../contracts/__Entity__SummaryResponse"
import { Get__Entity__sRequest } from "../contracts/Get__Entity__sRequest"
import { GetLookup__Entity__sByIdsRequest } from "../contracts/GetLookup__Entity__sByIdsRequest"
import { GetLookup__Entity__sRequest } from "../contracts/GetLookup__Entity__sRequest"
import { Lookup__Entity__Response } from "../contracts/Lookup__Entity__Response"
import { Update__Entity__Request } from "../contracts/Update__Entity__Request"
import { routes } from "./routes"
import { PageResult } from "@/components/lookup"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"

export const __Entities__Api = {
  // crud
  get: async (request: Get__Entity__sRequest) => {
    const { data } = await api.get<PagedData<__Entity__SummaryResponse>>(routes.get(), {
      params: request,
    })
    return data
  },

  getById: async (id: string) => {
    const { data } = await api.get<__Entity__Response>(routes.getById(id))
    return data
  },

  create: async (request: Create__Entity__Request) => await api.post(routes.create(), request),

  update: async (id: string, request: Update__Entity__Request) => await api.put(routes.update(id), request),

  delete: async (id: string) => await api.delete(routes.delete(id)),

  restore: async (id: string) => await api.put(routes.restore(id)),

  // lookup
  getLookup: async ({ searchTerm, cursor, pageSize, extra }: GetLookup__Entity__sRequest) => {
    const { data } = await api.get<PageResult<Lookup__Entity__Response>>(routes.getLookup(), {
      params: { search_term: searchTerm || "", cursor, page_size: pageSize, ...(extra ?? {}) },
    })
    return {
      ...data,
      items: data.items.map((item) => ({ ...item, label: `${item.code} - ${item.name}` })),
    }
  },

  getLookupByIds: async ({ ids, extra }: GetLookup__Entity__sByIdsRequest) => {
    const { data } = await api.post<Lookup__Entity__Response[]>(routes.getLookup(), {
      ids,
      ...(extra ?? {}),
    })
    return data.map((item) => ({ ...item, label: `${item.code} - ${item.name}` }))
  },
}

