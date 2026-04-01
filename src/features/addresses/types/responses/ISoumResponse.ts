import { IAimagResponse } from "./IAimagResponse"
import { IBags } from "./IBags"

export interface ISoumResponse {
  id: string
  code: string
  name: string
  bags: IBags[]
  aimag: IAimagResponse
}
