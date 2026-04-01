import { PointsRoutes } from "./points-routes"
import { CreateOrUpdatePointRequest } from "./types/create-or-update-point-request"
import { PointListResponse } from "./types/point-list-response"
import { PointResponse } from "./types/point-response"
import { PointSelectorResponse } from "./types/point-selector-response"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"

const getPointsAsync = async (query?: string) => {
  const { data } = await api.get(PointsRoutes.get(query))
  return data as PagedData<PointListResponse>
}

const getPointByIdAsync = async (id: string) => {
  const { data } = await api.get(PointsRoutes.getById(id))
  return data as PointResponse
}

const createPointAsync = async (request: CreateOrUpdatePointRequest) => {
  return await api.post(PointsRoutes.create, request)
}

const updatePointAsync = async (id: string, request: CreateOrUpdatePointRequest) => {
  return await api.put(PointsRoutes.update(id), request)
}

const deletePointAsync = async (id: string) => {
  return await api.delete(PointsRoutes.delete(id))
}

const getPointsForSelectorAsync = async (query?: string) => {
  const { data } = await api.get<PagedData<PointSelectorResponse>>(PointsRoutes.getForSelector(query))
  return data
}

export {
  getPointsAsync,
  getPointByIdAsync,
  createPointAsync,
  updatePointAsync,
  deletePointAsync,
  getPointsForSelectorAsync,
}
