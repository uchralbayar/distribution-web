import { CompaniesRoutes } from "./companies-routes"
import { CreateOrUpdateCompanyRequest } from "./types/create-or-update-company"
import { CompanyResponse } from "@/features/companies/types/company-responce"
import api from "@/lib/api"

const getCompanies = async (isIncludeDeleted: boolean) => {
  const { data } = await api.get(CompaniesRoutes.get(isIncludeDeleted))
  return data as CompanyResponse[]
}

const getCompanyById = async (id: string) => {
  const { data } = await api.get(CompaniesRoutes.getById(id))
  return data as CompanyResponse
}

const createCompany = async (request: CreateOrUpdateCompanyRequest) => {
  return await api.post(CompaniesRoutes.create, request)
}

const updateCompany = async (id: string, request: CreateOrUpdateCompanyRequest) => {
  return await api.put(CompaniesRoutes.update(id), request)
}

const deleteCompany = async (id: string) => {
  return await api.delete(CompaniesRoutes.delete(id))
}

const restoreCompany = async (id: string) => {
  return await api.put(CompaniesRoutes.restore(id))
}

export { getCompanies, getCompanyById, createCompany, deleteCompany, updateCompany, restoreCompany }
