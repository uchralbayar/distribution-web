const baseUrl = "/product-groups"

export const ProductGroupsRoutes = {
  get: (query?: string) => baseUrl + (query ? `?${query}` : ""),
  create: baseUrl,
  getById: (id: string) => `${baseUrl}/${id}`,
  update: (id: string) => `${baseUrl}/${id}`,
  delete: (id: string) => `${baseUrl}/${id}`,
  getForSelector: `${baseUrl}/selector`,
}
