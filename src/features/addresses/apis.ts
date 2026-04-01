import { IAimagResponse } from "./types/responses/IAimagResponse"
import { IAimagSummaryResponse } from "./types/responses/IAimagSummaryResponse"
import { ISoumResponse } from "./types/responses/ISoumResponse"
import { ISoumSummaryResponse } from "./types/responses/ISoumSummaryResponse"
import api from "@/lib/api"

const getAimagSummaries = async () => {
  const { data } = await api.get("aimags")
  return data as IAimagSummaryResponse[]
}

const getSoumSummaries = async () => {
  const { data } = await api.get("soums")
  return data as ISoumSummaryResponse[]
}

const getSoums = async (id: string) => {
  const { data } = await api.get(`aimags/${id}`)
  return data as IAimagResponse
}

const getBags = async (id: string) => {
  const { data } = await api.get(`soums/${id}`)
  return data as ISoumResponse
}

export { getAimagSummaries, getSoums, getBags, getSoumSummaries }
