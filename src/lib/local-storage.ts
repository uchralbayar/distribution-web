import { PaginationParam } from "@/types/pagination-param"

function getLocalStorage<T>(key: string) {
  const json = localStorage.getItem(key)

  if (!json) {
    return null
  }

  return JSON.parse(json) as T
}

const setLocalStorage = (key: string, value: any) => {
  const json = JSON.stringify(value)
  localStorage.setItem(key, json)
}

// Search Term
const getSearchTerm = (key: string) => {
  const searchTerm = getLocalStorage<string>(`${key}-search-term`)

  if (searchTerm == null) {
    return ""
  }

  return searchTerm
}

const setSearchTerm = (key: string, value: string) => {
  setLocalStorage(`${key}-search-term`, value)
}

// Pagination Param
const getPaginationParam = (key: string) => {
  const param = getLocalStorage<PaginationParam>(`${key}-pagination-param`)

  if (param == null) {
    return { page: 1, pageSize: 10 }
  }

  return param
}

const setPaginationParam = (key: string, paginationParam: PaginationParam) => {
  setLocalStorage(`${key}-pagination-param`, paginationParam)
}

export {
  getLocalStorage,
  setLocalStorage,
  getSearchTerm,
  setSearchTerm,
  getPaginationParam,
  setPaginationParam,
}
