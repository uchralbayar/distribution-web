import { type GetDivisionsRequest } from "../../contracts/GetDivisionsRequest"

export const keys = {
  all: ["divisions"] as const,
  list: (request: GetDivisionsRequest) => ["divisions", request] as const,
  detail: (id: string) => ["divisions", id] as const,
}
