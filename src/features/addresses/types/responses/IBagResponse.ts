import { ISoumResponse } from "./ISoumResponse"

export interface IBagResponse {
  id: string
  code: string
  name: string
  soum: ISoumResponse
}
