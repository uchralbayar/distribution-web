import { BrandsRoutes } from "./brands-routes"
import { BrandListResponse } from "./types/brand-list-response"
import { BrandResponse } from "./types/brand-response"
import { BrandSelectorResponse } from "./types/brand-selector-response"
import { CreateOrUpdateBrandRequest } from "./types/create-or-update-brand-request"
import { IntegrateBrandRequest } from "./types/integrate-brand-request"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"

const getBrands = async (query?: string) => {
  const { data } = await api.get<PagedData<BrandListResponse>>(BrandsRoutes.get(query))
  return data
}

const getBrandById = async (id: string) => {
  const { data } = await api.get(BrandsRoutes.getById(id))
  return data as BrandResponse
}

const createBrand = async (request: CreateOrUpdateBrandRequest) => {
  return await api.post(BrandsRoutes.create, request)
}

const updateBrand = async (id: string, request: CreateOrUpdateBrandRequest) => {
  return await api.put(BrandsRoutes.update(id), request)
}

const deleteBrand = async (id: string) => {
  return await api.delete(BrandsRoutes.delete(id))
}

const getBrandsForSelectorAsync = async (query?: string) => {
  const { data } = await api.get<PagedData<BrandSelectorResponse>>(BrandsRoutes.getForSelector(query))
  return data
}

const integrateBrandBy = async (request: IntegrateBrandRequest) => {
  return await api.put(BrandsRoutes.integrate(), request)
}

export {
  getBrands,
  getBrandById,
  createBrand,
  updateBrand,
  deleteBrand,
  getBrandsForSelectorAsync,
  integrateBrandBy,
}
