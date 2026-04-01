import { type Get__Entity__sRequest } from "../../contracts/Get__Entity__sRequest"

export const keys = {
  all: ["__entity_plural__"] as const,
  list: (request: Get__Entity__sRequest) => ["__entity_plural__", request] as const,
  detail: (id: string) => ["__entity_plural__", id] as const,
}

