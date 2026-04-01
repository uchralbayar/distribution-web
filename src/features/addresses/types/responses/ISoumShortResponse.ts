import { IAimagShortResponse } from "./IAimagShortResponse"

export interface ISoumShortResponse {
  id: string
  code: string
  name: string
  aimag: IAimagShortResponse
}
