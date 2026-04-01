const baseUrl = "/customers"

export const CustomersRoutes = {
  get: (query?: string) => baseUrl + (query ? `?${query}` : ""),
  create: baseUrl,
  getById: (id: string) => `${baseUrl}/${id}`,
  update: (id: string) => `${baseUrl}/${id}`,
  delete: (id: string) => `${baseUrl}/${id}`,
  getForSelector: (query?: string) => `${URL}/selector/${query ? `?${query}` : ""}`,
}
