import { IPoint } from "./point"

export type CustomerResponseType = {
  id: string
  code: string
  name: string
  parentName: string
  registryNumber?: string
  phones?: string[]
  secondPhone?: string
  types: number[]
  points: IPoint[]
}
