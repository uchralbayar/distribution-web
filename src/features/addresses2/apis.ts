import { AimagType } from "./types/aimag-type"
import { BagType } from "./types/bag-type"
import { SoumType } from "./types/soum-type"
import api from "@/lib/api"

const baseUrl = "/address"

const getAimags = async () => {
  const { data } = await api.get(`${baseUrl}/aimags`)
  return data as AimagType[]
}

const getSoums = async (aimagId?: string) => {
  if (!aimagId) {
    return []
  }

  const { data } = await api.get(`${baseUrl}/soums?aimagId=${aimagId ? aimagId : ""}`)
  return data as SoumType[]
}

const getBags = async (soumId?: string) => {
  if (!soumId) {
    return []
  }

  const { data } = await api.get(`${baseUrl}/bags?soumId=${soumId ? soumId : ""}`)
  return data as BagType[]
}

export { getAimags, getSoums, getBags }
