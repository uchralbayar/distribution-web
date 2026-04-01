import { ISoumSummaryResponse } from "./ISoumSummaryResponse"

export interface IAimagResponse {
  id: string
  code: string
  name: string
  soums: ISoumSummaryResponse[]
}
