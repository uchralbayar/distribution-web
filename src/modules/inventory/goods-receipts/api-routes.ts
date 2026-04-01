const baseUrl = "/goods-receipts"

export const GoodsReceiptsRoutes = {
  get: (query?: string) => baseUrl + (query ? `?${query}` : ""),
  getById: (id: string) => `${baseUrl}/${id}`,
  getExport: (query?: string) => `${baseUrl}/export${query ? `?${query}` : ""}`,
}
