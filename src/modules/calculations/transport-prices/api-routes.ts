const baseUrl = "/tariffs"
export const TransportPricesRoutes = {
  get: (query?: string) => baseUrl + (query ? `?${query}` : ""),
  create: baseUrl,
  getById: (id: string) => `${baseUrl}/${id}`,
  update: (id: string) => `${baseUrl}/${id}`,
  delete: (id: string) => `${baseUrl}/${id}`,
  activate: (id: string) => `${baseUrl}/${id}/activate`,
  deactivate: (id: string) => `${baseUrl}/${id}/deactivate`,
}

export const keys = {
  list: ["get-transport-prices"] as const,
  create: ["create-transport-price"] as const,
  edit: ["edit-transport-price"] as const,
  statusUpdate: ["update-transport-price-status"] as const,
}
