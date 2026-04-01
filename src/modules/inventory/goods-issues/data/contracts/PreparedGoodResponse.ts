import { PreparedGoodItemResponse } from "./PreparedGoodItemResponse"

export type PreparedGoodResponse = {
  id: string
  createdBy: string
  createdOn: string
  items: PreparedGoodItemResponse[]
}
