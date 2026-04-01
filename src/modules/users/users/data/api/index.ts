import { CreateUserRequest } from "../contracts/CreateUserRequest"
import { GetLookupUsersByIdsRequest } from "../contracts/GetLookupUsersByIdsRequest"
import { GetLookupUsersRequest } from "../contracts/GetLookupUsersRequest"
import { GetUsersRequest } from "../contracts/GetUsersRequest"
import { LookupUserResponse } from "../contracts/LookupUserResponse"
import { UpdateUserRequest } from "../contracts/UpdateUserRequest"
import { UserResponse } from "../contracts/UserResponse"
import { UserSummaryResponse } from "../contracts/UserSummaryResponse"
import { routes } from "./routes"
import { PageResult } from "@/components/lookup"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"

export const UsersApi = {
  // crud
  get: async (request: GetUsersRequest) => {
    const { data } = await api.get<PagedData<UserSummaryResponse>>(routes.get(), {
      params: request,
    })
    return data
  },

  getById: async (id: string) => {
    const { data } = await api.get<UserResponse>(routes.getById(id))
    return data
  },

  create: async (request: CreateUserRequest) => await api.post(routes.create(), request),

  update: async (id: string, request: UpdateUserRequest) => await api.put(routes.update(id), request),

  delete: async (id: string) => await api.delete(routes.delete(id)),

  restore: async (id: string) => await api.put(routes.restore(id)),

  createOtp: async (id: string) => await api.post(routes.createOtp(id)),

  // lookup
  getLookup: async ({ searchTerm, cursor, pageSize, extra }: GetLookupUsersRequest) => {
    const { data } = await api.get<PageResult<LookupUserResponse>>(routes.getLookup(), {
      params: { search_term: searchTerm || "", cursor, page_size: pageSize, ...(extra ?? {}) },
    })
    return {
      ...data,
      items: data.items.map((item) => ({
        ...item,
        label: `${item.code} - ${item.firstName} ${item.lastName}`,
      })),
    }
  },

  getLookupByIds: async ({ ids, extra }: GetLookupUsersByIdsRequest) => {
    const { data } = await api.post<LookupUserResponse[]>(routes.getLookup(), {
      ids,
      ...(extra ?? {}),
    })
    return data.map((item) => ({ ...item, label: `${item.code} - ${item.firstName} ${item.lastName}` }))
  },
}
