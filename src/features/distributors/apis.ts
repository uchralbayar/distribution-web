import { IDistributor } from "./types/distributor"
import { DistributorSelectorResponse } from "./types/distributor-selector-response"
import { PageResult } from "@/components/lookup"
import api from "@/lib/api"

const URL = "/distributors"

const getDistributors = async () => {
  const { data } = await api.get(URL)
  return data as IDistributor[]
}
const getForSelector = async () => {
  const { data } = await api.get<PageResult<DistributorSelectorResponse>>(`${URL}/lookup`)
  return data.items
}

export { getDistributors, getForSelector }
