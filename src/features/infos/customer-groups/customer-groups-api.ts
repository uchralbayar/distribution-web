import { CustomerGroupsRoutes } from "./customer-groups-routes"
import { CreateOrUpdateCustomerGroupRequest } from "./types/create-or-update-customer-group-request"
import { CustomerGroupListResponse } from "./types/customer-group-list-response"
import { CustomerGroupResponse } from "./types/customer-group-response"
import { CustomerGroupSelectorResponse } from "./types/customer-group-selector-response"
import api from "@/lib/api"

const getCustomerGroups = async (query?: string) => {
  const { data } = await api.get(CustomerGroupsRoutes.get(query))
  return data as CustomerGroupListResponse[]
}

const getCustomerGroupById = async (id: string) => {
  const { data } = await api.get(CustomerGroupsRoutes.getById(id))
  return data as CustomerGroupResponse
}

const createCustomerGroup = async (request: CreateOrUpdateCustomerGroupRequest) => {
  return await api.post(CustomerGroupsRoutes.create, request)
}

const updateCustomerGroup = async (id: string, request: CreateOrUpdateCustomerGroupRequest) => {
  return await api.put(CustomerGroupsRoutes.update(id), request)
}

const deleteCustomerGroup = async (id: string) => {
  return await api.delete(CustomerGroupsRoutes.delete(id))
}

const getCustomerGroupsForSelectorAsync = async () => {
  const { data } = await api.get(CustomerGroupsRoutes.getForSelector)
  return data as CustomerGroupSelectorResponse[]
}

export {
  getCustomerGroups,
  getCustomerGroupById,
  createCustomerGroup,
  updateCustomerGroup,
  deleteCustomerGroup,
  getCustomerGroupsForSelectorAsync,
}
