import { IStoreman } from "@/features/storemans/types/storeman"
import api from "@/lib/api"

const URL = "/storemans"

const getStoremans = async () => {
  const { data } = await api.get(URL)
  return data as IStoreman[]
}

export { getStoremans }
