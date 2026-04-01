const baseUrl = "/invoices"

export const InvoicesRoutes = {
  get: (query?: string) => baseUrl + (query ? `?${query}` : ""),
  create: baseUrl,
  getById: (id: string) => `${baseUrl}/${id}`,
  update: (id: string) => `${baseUrl}/${id}`,
  delete: (id: string) => `${baseUrl}/${id}`,
  invoiceApproved: (id: string) => `${baseUrl}/${id}/approve`,
  cancelInvoiceApproved: (id: string) => `${baseUrl}/${id}/cancel-approved`,
  invoiceReturn: (id: string) => `${baseUrl}/${id}/return`,
  cancelInvoiceReturn: (id: string) => `${baseUrl}/${id}/cancel-return`,
}
