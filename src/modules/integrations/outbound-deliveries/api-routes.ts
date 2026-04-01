const baseUrl = "/integrations/outbound-deliveries"

export const OutboundDeliveriesRoutes = {
  get: (query?: string) => baseUrl + (query ? `?${query}` : ""),
  getById: (id: string) => `${baseUrl}/${id}`,
  resend: (id: string) => `${baseUrl}/${id}/send`,
}
