import { CreateTransportRequest } from "../contracts/CreateTransportRequest"
import { GetLookupTransportsByIdsRequest } from "../contracts/GetLookupTransportsByIdsRequest"
import { GetLookupTransportsRequest } from "../contracts/GetLookupTransportsRequest"
import { GetTransportsRequest } from "../contracts/GetTransportsRequest"
import { LookupTransportResponse } from "../contracts/LookupTransportResponse"
import { TransportResponse } from "../contracts/TransportResponse"
import { TransportSummaryResponse } from "../contracts/TransportSummaryResponse"
import { UpdateTransportRequest } from "../contracts/UpdateTransportRequest"
import { routes } from "./routes"
import { PageResult } from "@/components/lookup"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"

export const TransportsApi = {
  // crud
  get: async (request: GetTransportsRequest) => {
    const { data } = await api.get<PagedData<TransportSummaryResponse>>(routes.get(), {
      params: request,
    })
    return data
  },

  getById: async (id: string) => {
    const { data } = await api.get<TransportResponse>(routes.getById(id))
    return data
  },

  create: async (request: CreateTransportRequest) => await api.post(routes.create(), request),

  update: async (id: string, request: UpdateTransportRequest) => await api.put(routes.update(id), request),

  delete: async (id: string) => await api.delete(routes.delete(id)),

  restore: async (id: string) => await api.put(routes.restore(id)),

  // lookup
  getLookup: async ({ searchTerm, cursor, pageSize, extra }: GetLookupTransportsRequest) => {
    const { data } = await api.get<PageResult<LookupTransportResponse>>(routes.getLookup(), {
      params: { search_term: searchTerm || "", cursor, page_size: pageSize, ...(extra ?? {}) },
    })
    return {
      ...data,
      items: data.items.map((item) => ({ ...item, label: `${item.number} - ${item.modelName}` })),
    }
  },

  getLookupByIds: async ({ ids, extra }: GetLookupTransportsByIdsRequest) => {
    const { data } = await api.post<LookupTransportResponse[]>(routes.getLookup(), {
      ids,
      ...(extra ?? {}),
    })
    return data.map((item) => ({ ...item, label: `${item.number} - ${item.modelName}` }))
  },
}
