import { CategoriesRoutes } from "./categories-routes"
import { CategoryListResponse } from "./types/category-list-response"
import { CategoryResponse } from "./types/category-response"
import { CategorySelectorResponse } from "./types/category-selector-response"
import { CreateOrUpdateCategoryRequest } from "./types/create-or-update-category-request"
import { IntegrateCategoryRequest } from "./types/integrate-category-request copy"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"

const getCategories = async (query?: string) => {
  const { data } = await api.get(CategoriesRoutes.get(query))
  return data as CategoryListResponse[]
}

const getCategoryById = async (id: string) => {
  const { data } = await api.get(CategoriesRoutes.getById(id))
  return data as CategoryResponse
}

const createCategory = async (request: CreateOrUpdateCategoryRequest) => {
  return await api.post(CategoriesRoutes.create, request)
}

const updateCategory = async (id: string, request: CreateOrUpdateCategoryRequest) => {
  return await api.put(CategoriesRoutes.update(id), request)
}

const deleteCategory = async (id: string) => {
  return await api.delete(CategoriesRoutes.delete(id))
}

const getCategoriesForSelectorAsync = async () => {
  const { data } = await api.get(CategoriesRoutes.getForSelector)
  return data as CategorySelectorResponse[]
}

const integrateCategoryBy = async (request: IntegrateCategoryRequest) => {
  return await api.put(CategoriesRoutes.integrate(), request)
}

export {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
  getCategoriesForSelectorAsync,
  integrateCategoryBy,
}
