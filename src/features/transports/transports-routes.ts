const baseUrl = "/transports"

export const TransportsRoutes = {
  get: (isIncludeDeleted: boolean) => `${baseUrl}?IsIncludeDeleted=${isIncludeDeleted}`,
  getById: (id: string) => `${baseUrl}/${id}`,
  create: baseUrl,
  update: (id: string) => `${baseUrl}/${id}`,
  delete: (id: string) => `${baseUrl}/${id}`,
  restore: (id: string) => `${baseUrl}/${id}/restore`,
  getForSelector: (query?: string) => `${baseUrl}/selector/${query ? `?${query}` : ""}`,
}
