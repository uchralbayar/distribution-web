const baseUrl = "/deliveries"

export const DeliveriesRoutes = {
  get: (query?: string) => baseUrl + (query ? `?${query}` : ""),
  getById: (id: string) => `${baseUrl}/${id}`,
  getByVerifyCode: (id: string) => `${baseUrl}/${id}/verify-code`,
  sendMessage: (id: string) => `${baseUrl}/${id}/send-message`,
  sendMessageWithPhone: (id: string) => `${baseUrl}/${id}/send-message-with-phone`,
}
