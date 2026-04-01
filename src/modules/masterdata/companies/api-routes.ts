const baseUrl = "/companies"

export const CompaniesRoutes = {
  get: () => baseUrl,
  getById: (id: string) => `${baseUrl}/${id}`,
  create: () => baseUrl,
  update: (id: string) => `${baseUrl}/${id}`,
  delete: (id: string) => `${baseUrl}/${id}`,
  lookup: {
    page: () => `${baseUrl}/lookup`,
    byIds: () => `${baseUrl}/lookup`,
  },
}
