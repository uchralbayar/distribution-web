const baseUrl = "/integrations/sale-orders"

export const SaleOrdersRoutes = {
  get: (query?: string) => baseUrl + (query ? `?${query}` : ""),
  getById: (id: string) => `${baseUrl}/${id}`,
  send: (id: string) => `${baseUrl}/${id}/send`,
}
