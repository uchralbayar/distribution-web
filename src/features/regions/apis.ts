import { CreateRegionType } from "./types/Requests/create-region-type"
import { UpdateRegionType } from "./types/Requests/update-region-type"
import { IRegionResponse } from "./types/Responses/region-response"
import { RegionSummaryResponseType } from "./types/Responses/region-summary-response-type"
import api from "@/lib/api"

const URL = "/regions"

const getRegions = async () => {
  const { data } = await api.get(URL)
  return data as RegionSummaryResponseType[]
}

const getRegionById = async (id: string) => {
  const { data } = await api.get(`${URL}/${id}`)
  return data as IRegionResponse
}

const createRegion = async (request: CreateRegionType) => {
  return await api.post(URL, request)
}

const updateRegion = async (id: string, request: UpdateRegionType) => {
  return await api.put(`${URL}/${id}`, request)
}

const deleteRegion = async (id: string) => {
  return await api.delete(`${URL}/${id}`)
}

export { getRegions, getRegionById, createRegion, deleteRegion, updateRegion }
