const baseUrl = "/products"

export const ProductsRoutes = {
  get: (query?: string) => baseUrl + (query ? `?${query}` : ""),
  getForSelector: (query?: string) => `${baseUrl}/selector/${query ? `?${query}` : ""}`,
  getById: (id: string) => `${baseUrl}/${id}`,
  create: baseUrl,
  update: (id: string) => `${baseUrl}/${id}`,
  delete: (id: string) => `${baseUrl}/${id}`,
  addItem: (id: string) => `${baseUrl}/${id}/barcodes`,
  editItem: (id: string, itemId: string) => `${baseUrl}/${id}/barcodes/${itemId}`,
  removeItem: (id: string, itemId: string) => `${baseUrl}/${id}/barcodes/${itemId}`,
  bySku: (query?: string) => `${baseUrl}/integrate${query ? `?${query}` : ""}`,
  integrateById: (id: string) => `${baseUrl}/${id}/integrate`,
  getBarcodes: (query?: string) => `/barcodes` + (query ? `?${query}` : ""),
}
