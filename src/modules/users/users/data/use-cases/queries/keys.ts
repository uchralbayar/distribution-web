import { type GetUsersRequest } from "../../contracts/GetUsersRequest"

export const keys = {
  all: ["users"] as const,
  list: (request: GetUsersRequest) => ["users", request] as const,
  detail: (id: string) => ["users", id] as const,
}
