import { type GetTransportsRequest } from "../../contracts/GetTransportsRequest"

export const keys = {
  all: ["transports"] as const,
  list: (request: GetTransportsRequest) => ["transports", request] as const,
  detail: (id: string) => ["transports", id] as const,
}
