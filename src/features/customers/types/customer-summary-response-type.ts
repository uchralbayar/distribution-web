import { IPoint } from "./point"

export type CustomerSummaryResponseType = {
  id: string
  code: string
  name: string
  parentName: string
  registryNumber?: string
  phones?: string[]
  secondPhone?: string
  addressDescription?: string
  points: IPoint[]
}
