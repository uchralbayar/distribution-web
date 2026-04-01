import { TransportsRoutes } from "./transports-routes"
import { CreateOrUpdateTransportRequest } from "./types/create-or-update-transport-request"
import { TransportListResponse } from "./types/transport-list-responce"
import { TransportResponse } from "./types/transport-responce"
import { TransportSelectorResponse } from "./types/transport-selector-response"
import api from "@/lib/api"

const getTransports = async (isIncludeDeleted: boolean) => {
  const { data } = await api.get(TransportsRoutes.get(isIncludeDeleted))
  return data as TransportListResponse[]
}

const getTransportById = async (id: string) => {
  const { data } = await api.get(TransportsRoutes.getById(id))
  return data as TransportResponse
}

const createTransport = async (request: CreateOrUpdateTransportRequest) => {
  return await api.post(TransportsRoutes.create, request)
}

const updateTransport = async (id: string, request: CreateOrUpdateTransportRequest) => {
  return await api.put(TransportsRoutes.update(id), request)
}

const deleteTransport = async (id: string) => {
  return await api.delete(TransportsRoutes.delete(id))
}

const restoreTransport = async (id: string) => {
  return await api.put(TransportsRoutes.restore(id))
}

const getForSelector = async () => {
  const { data } = await api.get(TransportsRoutes.getForSelector())
  return data as TransportSelectorResponse[]
}

// const getTransportsForSelector = async (query?: string) => {
//   const { data } = await api.get(TransportsRoutes.getForSelector(query))
//   return data as PagedData<TransportSelectorResponse>
// }

export {
  getTransports,
  getTransportById,
  createTransport,
  updateTransport,
  deleteTransport,
  restoreTransport,
  getForSelector,
  // getTransportsForSelector,
}
