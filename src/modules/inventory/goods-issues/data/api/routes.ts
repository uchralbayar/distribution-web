const baseUrl = "/goods-issues"

export const routes = {
  get: () => baseUrl,
  getById: (id: string) => `${baseUrl}/${id}`,
  print: () => `${baseUrl}/invoice-report`,
  export: () => `${baseUrl}/export`,
  printById: (id: string) => `${baseUrl}/${id}/invoice`,
  printByIdWithBarcode: (id: string) => `${baseUrl}/${id}/invoice-barcode`,
}
