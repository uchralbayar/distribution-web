const baseUrl = "/barcodes"

export const BarcodesRoutes = {
  get: (query?: string) => baseUrl + (query ? `?${query}` : ""),
  getById: (id: string) => `${baseUrl}/${id}`,
  create: () => baseUrl,
  update: (id: string) => `${baseUrl}/${id}`,
  delete: (id: string) => `${baseUrl}/${id}`,
  integrateByCode: (code: string) => `${baseUrl}/integrate-by-code/${code}`,
}
