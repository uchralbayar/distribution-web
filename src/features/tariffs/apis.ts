import {
  getTariffFilterQuery,
  TariffFilterParams,
} from "./components/tariff-list/filter/tariff-filter-schema"
import { CreateTariffRequest } from "./types/create-tariff-request"
import { TariffListResponse } from "./types/tariff-list-response"
import { TariffResponse } from "./types/tariff-response"
import { UpdateTariffRequest } from "./types/update-tariff-request"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"

const URL = "/tariffs"

const getTariffs = async (filterParams: TariffFilterParams) => {
  const query = getTariffFilterQuery(filterParams, "api")
  const { data } = await api.get<PagedData<TariffListResponse>>(URL + (query ? `?${query}` : ""))
  return data
}

const getTariffById = async (id: string) => {
  const { data } = await api.get<TariffResponse>(`${URL}/${id}`)
  return data
}

const createTariff = async (request: CreateTariffRequest) => {
  return await api.post(URL, request)
}

const updateTariff = async (id: string, request: UpdateTariffRequest) => {
  return await api.put(`${URL}/${id}`, request)
}

const deleteTariff = async (id: string) => {
  return await api.delete(`${URL}/${id}`)
}

export { getTariffs, getTariffById, createTariff, deleteTariff, updateTariff }
