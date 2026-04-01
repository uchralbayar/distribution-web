const baseUrl = "/barcodes"

export const BarcodesRoutes = {
  get: (query?: string) => baseUrl + (query ? `?${query}` : ""),
  getForSelector: (query?: string) => `${baseUrl}/selector/${query ? `?${query}` : ""}`,
  getById: (id: string) => `${baseUrl}/${id}`,
  create: baseUrl,
  update: (id: string) => `${baseUrl}/${id}`,
  delete: (id: string) => `${baseUrl}/${id}`,
  integrateById: (id: string) => `${baseUrl}/${id}/integrate`,
  integrateByCode: (query?: string) => `${baseUrl}/integrate${query ? `?${query}` : ""}`,
}
