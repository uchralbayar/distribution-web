const baseUrl = "/divisions"

export const DivisionsRoutes = {
  get: () => baseUrl,
  create: baseUrl,
  getById: (id: string) => `${baseUrl}/${id}`,
  update: (id: string) => `${baseUrl}/${id}`,
  delete: (id: string) => `${baseUrl}/${id}`,
  getForSelector: () => `${baseUrl}/selector`,
  getByCutomerId: (id: string) => `${baseUrl}/customer/${id}`,
}
