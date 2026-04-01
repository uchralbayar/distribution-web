import { EmployeesRoutes } from "./employees-routes"
import { CreateOrUpdateEmployeeRequest } from "./types/create-or-update-employee-request"
import { EmployeeListResponse } from "./types/employee-list-response"
import { EmployeeResponse } from "./types/employee-response"
import { EmployeeSelectorResponse } from "./types/employee-selector-response"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"

const getEmployeesAsync = async (query?: string) => {
  const { data } = await api.get(EmployeesRoutes.get(query))
  return data as PagedData<EmployeeListResponse>
}

const getEmployeeByIdAsync = async (id: string) => {
  const { data } = await api.get(EmployeesRoutes.getById(id))
  return data as EmployeeResponse
}

const createEmployeeAsync = async (request: CreateOrUpdateEmployeeRequest) => {
  return await api.post(EmployeesRoutes.create, request)
}

const updateEmployeeAsync = async (id: string, request: CreateOrUpdateEmployeeRequest) => {
  return await api.put(EmployeesRoutes.update(id), request)
}

const deleteEmployeeAsync = async (id: string) => {
  return await api.delete(EmployeesRoutes.delete(id))
}

const restoreEmployeeAsync = async (id: string) => {
  return await api.delete(EmployeesRoutes.restore(id))
}

const getEmployeesForSelectorAsync = async (query?: string) => {
  const { data } = await api.get(EmployeesRoutes.getForSelector(query))
  return data as PagedData<EmployeeSelectorResponse>
}

export {
  getEmployeesAsync,
  getEmployeeByIdAsync,
  createEmployeeAsync,
  updateEmployeeAsync,
  deleteEmployeeAsync,
  restoreEmployeeAsync,
  getEmployeesForSelectorAsync,
}
