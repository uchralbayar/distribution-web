import { LocationsRoutes } from "./locations-routes"
import { CreateOrUpdateLocationRequest } from "./types/create-or-update-location-request"
import { LocationListResponse } from "./types/location-list-response"
import { LocationResponse } from "./types/location-response"
import { LocationSelectorResponse } from "./types/location-selector-response"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"

const getLocationsAsync = async (query?: string) => {
  const { data } = await api.get(LocationsRoutes.get(query))
  return data as PagedData<LocationListResponse>
}

const getLocationByIdAsync = async (id: string) => {
  const { data } = await api.get(LocationsRoutes.getById(id))
  return data as LocationResponse
}

const createLocationAsync = async (request: CreateOrUpdateLocationRequest) => {
  return await api.post(LocationsRoutes.create, request)
}

const updateLocationAsync = async (id: string, request: CreateOrUpdateLocationRequest) => {
  return await api.put(LocationsRoutes.update(id), request)
}

const deleteLocationAsync = async (id: string) => {
  return await api.delete(LocationsRoutes.delete(id))
}

const getLocationsForSelectorAsync = async (query?: string) => {
  const { data } = await api.get<PagedData<LocationSelectorResponse>>(LocationsRoutes.getForSelector(query))
  return data
}

export {
  getLocationsAsync,
  getLocationByIdAsync,
  createLocationAsync,
  updateLocationAsync,
  deleteLocationAsync,
  getLocationsForSelectorAsync,
}
