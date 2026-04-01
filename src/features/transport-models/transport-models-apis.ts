import { TransportModelsRoutes } from "./transport-models-routes"
import { CreateOrUpdateTransportModel } from "./types/create-or-update-transport-model"
import { TransportModelListResponse } from "./types/transport-model-list-response"
import api from "@/lib/api"

const getTransportModels = async (isIncludeDeleted: boolean) => {
  const { data } = await api.get(TransportModelsRoutes.get(isIncludeDeleted))
  return data as TransportModelListResponse[]
}

const getTransportModelById = async (id: string) => {
  const { data } = await api.get(TransportModelsRoutes.getById(id))
  return data as TransportModelListResponse
}

const createTransportModel = async (request: CreateOrUpdateTransportModel) => {
  return await api.post(TransportModelsRoutes.create, request)
}

const updateTransportModel = async (id: string, request: CreateOrUpdateTransportModel) => {
  return await api.put(TransportModelsRoutes.update(id), request)
}

const deleteTransportModel = async (id: string) => {
  return await api.delete(TransportModelsRoutes.delete(id))
}

const restoreTransportModel = async (id: string) => {
  return await api.put(TransportModelsRoutes.restore(id))
}

export {
  getTransportModels,
  createTransportModel,
  getTransportModelById,
  deleteTransportModel,
  updateTransportModel,
  restoreTransportModel,
}
