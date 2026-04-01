const baseUrl = "/employees"

export const EmployeesRoutes = {
  get: (query?: string) => baseUrl + (query ? `?${query}` : ""),
  getById: (id: string) => `${baseUrl}/${id}`,
  create: baseUrl,
  update: (id: string) => `${baseUrl}/${id}`,
  delete: (id: string) => `${baseUrl}/${id}`,
  restore: (id: string) => `${baseUrl}/${id}/restore`,
  getForSelector: (query?: string) => `${baseUrl}/selector/${query ? `?${query}` : ""}`,
}
