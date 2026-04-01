const baseUrl = "/packages"

export const PackagesRoutes = {
  get: (query?: string) => baseUrl + (query ? `?${query}` : ""),
  getById: (id: string) => `${baseUrl}/${id}`,
  setVolume: (id: string, lineItemId: string) => `${baseUrl}/${id}/line-items/${lineItemId}/set-volume`,
}
