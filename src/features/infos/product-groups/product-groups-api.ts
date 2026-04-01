import { ProductGroupsRoutes } from "./product-groups-routes"
import { CreateOrUpdateProductGroupRequest } from "./types/create-or-update-product-group-request"
import { ProductGroupListResponse } from "./types/product-group-list-response"
import { ProductGroupResponse } from "./types/product-group-response"
import { ProductGroupSelectorResponse } from "./types/product-group-selector-response"
import api from "@/lib/api"

const getProductGroups = async (query?: string) => {
  const { data } = await api.get(ProductGroupsRoutes.get(query))
  return data as ProductGroupListResponse[]
}

const getProductGroupById = async (id: string) => {
  const { data } = await api.get(ProductGroupsRoutes.getById(id))
  return data as ProductGroupResponse
}

const createProductGroup = async (request: CreateOrUpdateProductGroupRequest) => {
  return await api.post(ProductGroupsRoutes.create, request)
}

const updateProductGroup = async (id: string, request: CreateOrUpdateProductGroupRequest) => {
  return await api.put(ProductGroupsRoutes.update(id), request)
}

const deleteProductGroup = async (id: string) => {
  return await api.delete(ProductGroupsRoutes.delete(id))
}

const getProductGroupsForSelectorAsync = async () => {
  const { data } = await api.get(ProductGroupsRoutes.getForSelector)
  return data as ProductGroupSelectorResponse[]
}

export {
  getProductGroups,
  getProductGroupById,
  createProductGroup,
  updateProductGroup,
  deleteProductGroup,
  getProductGroupsForSelectorAsync,
}
