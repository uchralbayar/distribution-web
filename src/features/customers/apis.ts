import { IAddBranchRequest } from "./types/Requests/add-branch-request"
import { UpdateBranchRequest } from "./types/Requests/update-branch-request"
import { BranchResponseType } from "./types/Responses/branch-response-type"
import { ICustomerBranchResponseType } from "./types/Responses/customer-branch-response-type"
import { ICustomerResponse } from "./types/Responses/customer-response"
import { IAddCustomerPoint } from "./types/add-customer-point"
import { CreateCustomerType } from "./types/create-customer-type"
import { CustomerSelectorResponseType } from "./types/customer-selector-response-type"
import { CustomerSummaryResponseType } from "./types/customer-summary-response-type"
import { UpdateCustomerType } from "./types/update-customer-type"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"

const URL = "/customers"

const getCustomers = async () => {
  const { data } = await api.get(URL)
  return data as CustomerSummaryResponseType[]
}

const getCustomersForSelector = async () => {
  const { data } = await api.get(URL)
  return data as PagedData<CustomerSelectorResponseType>
}

const getCustomerById = async (id: string) => {
  const { data } = await api.get(`${URL}/${id}`)
  return data as ICustomerResponse
}

const createCustomer = async (request: CreateCustomerType) => {
  return await api.post(URL, request)
}

const updateCustomer = async (id: string, request: UpdateCustomerType) => {
  return await api.put(`${URL}/${id}`, request)
}

const deleteCustomer = async (id: string) => {
  return await api.delete(`${URL}/${id}`)
}

const addCustomerPoint = async (id: string, request: IAddCustomerPoint) => {
  return await api.post(`${URL}/${id}/points`, request)
}

const removeCustomerPoint = async (id: string, pointId: string) => {
  return await api.delete(`${URL}/${id}/points/${pointId}`)
}

const addCustomerBranch = async (id: string, request: IAddBranchRequest) =>
  await api.post(`${URL}/${id}/branches`, request)

const getBranchById = async (id: string, addressId: string) => {
  const { data } = await api.get(`${URL}/${id}/branches/${addressId}`)
  return data as BranchResponseType
}

const updateCustomerBranch = async (id: string, branchId: string, request: UpdateBranchRequest) => {
  return await api.put(`${URL}/${id}/branches/${branchId}`, request)
}

const removeCustomerBranch = async (id: string, branchId: string) => {
  return await api.delete(`${URL}/${id}/branches/${branchId}`)
}

const getCustomerBranches = async () => {
  const { data } = await api.get(`${URL}/branches`)
  return data as ICustomerBranchResponseType[]
}

const getForSelector = (query?: string) => {
  return `${URL}/selector${query ? `?${query}` : ""}`
}

export {
  getCustomers,
  getCustomersForSelector,
  getCustomerById,
  createCustomer,
  deleteCustomer,
  updateCustomer,
  addCustomerPoint,
  removeCustomerPoint,
  addCustomerBranch,
  getBranchById,
  updateCustomerBranch,
  removeCustomerBranch,
  getCustomerBranches,
  getForSelector,
}
