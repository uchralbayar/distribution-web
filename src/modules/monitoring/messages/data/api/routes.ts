const baseUrl = "/messages"

export const routes = {
  getInboxMessages: () => `${baseUrl}/inbox`,
  getOutboxMessages: () => `${baseUrl}/outbox`,
  reprocessInboxMessage: (id: string) => `${baseUrl}/inbox/${id}/reprocess`,
  reprocessOutboxMessage: (id: string) => `${baseUrl}/outbox/${id}/reprocess`,
}
