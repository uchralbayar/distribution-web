import { type GetMessagesRequest } from "../../contracts/GetMessagesRequest"

export const keys = {
  all: ["messages"] as const,
  inboxList: (request: GetMessagesRequest) => ["messages", "inbox", request] as const,
  outboxList: (request: GetMessagesRequest) => ["messages", "outbox", request] as const,
}
