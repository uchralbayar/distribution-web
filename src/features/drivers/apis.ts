import { DriverSelectorResponse } from "./types/driver-selector-response"
import { PageResult } from "@/components/lookup"
import { IDriver } from "@/features/drivers/types/driver"
import api from "@/lib/api"

const URL = "/drivers"

const getDrivers = async () => {
  const { data } = await api.get(URL)
  return data as IDriver[]
}
const getForSelector = async () => {
  const { data } = await api.get<PageResult<DriverSelectorResponse>>(`${URL}/lookup`)
  return data.items
}

export { getDrivers, getForSelector }
