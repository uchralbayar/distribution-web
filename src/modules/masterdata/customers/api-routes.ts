const baseUrl = "/customers"

export const CustomersRoutes = {
  get: () => baseUrl,
  getById: (id: string) => `${baseUrl}/${id}`,
  create: () => baseUrl,
  update: (id: string) => `${baseUrl}/${id}`,
  delete: (id: string) => `${baseUrl}/${id}`,
}

