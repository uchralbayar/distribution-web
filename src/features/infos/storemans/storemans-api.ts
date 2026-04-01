import { StoremansRoutes } from "./storemans-routes"
import { StoremanListResponse } from "./types/storeman-list-response"
import api from "@/lib/api"

const getStoremans = async () => {
  const { data } = await api.get(StoremansRoutes.get)
  return data as StoremanListResponse[]
}

const updateStoreman = async (id: string, storageId: string) => {
  return await api.put(StoremansRoutes.update(id), { storageId: storageId })
}

export { getStoremans, updateStoreman }
