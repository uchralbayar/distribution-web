const baseUrl = "/storage-distances"

export const StorageDistancesRoutes = {
  get: () => baseUrl,
  create: baseUrl,
  getById: (id: string) => `${baseUrl}/${id}`,
  update: (id: string) => `${baseUrl}/${id}`,
  delete: (id: string) => `${baseUrl}/${id}`,
  getForSelector: (query?: string) => `${baseUrl}/selector/${query ? `?${query}` : ""}`,
  getByCutomerId: (id: string) => `${baseUrl}/customer/${id}`,
}
