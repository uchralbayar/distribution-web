import { StorageSelectorResponse } from "./storage-select/storage-selector-response"
import { ICreateStorage } from "./types/create-storage"
import { IStorage } from "./types/storage"
import { IUpdateStorage } from "./types/update-storage"
import api from "@/lib/api"

const URL = "/storages"

const getStorages = async () => {
  const { data } = await api.get(URL)
  return data as IStorage[]
}

const getStorageById = async (id: string) => {
  const { data } = await api.get(`${URL}/${id}`)
  return data as IStorage
}

const createStorage = async (request: ICreateStorage) => {
  return await api.post(URL, request)
}

const updateStorage = async (id: string, request: IUpdateStorage) => {
  return await api.put(`${URL}/${id}`, request)
}

const deleteStorage = async (id: string) => {
  return await api.delete(`${URL}/${id}`)
}

const getForSelector = async () => {
  const { data } = await api.get<StorageSelectorResponse[]>(`${URL}/selector`)
  return data
}

const getForSelectorByDivision = async (divisionId: string) => {
  const { data } = await api.get<StorageSelectorResponse[]>(`${URL}/selector/${divisionId}`)
  return data
}

export {
  getForSelector,
  getStorages,
  getStorageById,
  createStorage,
  deleteStorage,
  updateStorage,
  getForSelectorByDivision,
}
