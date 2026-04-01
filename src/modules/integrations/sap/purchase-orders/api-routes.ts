const baseUrl = "/integrations/purchase-orders"

export const PurchaseOrdersRoutes = {
  get: (query?: string) => baseUrl + (query ? `?${query}` : ""),
  getById: (id: string) => `${baseUrl}/${id}`,
  send: (id: string) => `${baseUrl}/${id}/send`,
  retrieve: (id: string) => `${baseUrl}/${id}/retrieve`,
  retrievePrice: (id: string) => `${baseUrl}/${id}/retrieve-price`,
}
