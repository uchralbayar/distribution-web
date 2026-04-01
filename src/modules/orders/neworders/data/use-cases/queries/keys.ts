import { type GetOrdersRequest } from "../../contracts/GetOrdersRequest"

export const keys = {
  all: ["orders"] as const,
  list: (request: GetOrdersRequest) => ["orders", request] as const,
  detail: (id: string) => ["orders", id] as const,
}
