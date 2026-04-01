const baseUrl = "/users"

export const UsersRoutes = {
  get: (isIncludeDeleted: boolean) => `${baseUrl}?IsIncludeDeleted=${isIncludeDeleted}`,
  create: baseUrl,
  getById: (id: string) => `${baseUrl}/${id}`,
  update: (id: string) => `${baseUrl}/${id}`,
  delete: (id: string) => `${baseUrl}/${id}`,
  restore: (id: string) => `${baseUrl}/${id}/restore`,
  createOtp: (id: string) => `${baseUrl}/${id}/create-otp`,
  changeAvatar: `${baseUrl}/change-avatar`,
  getForSelector: (query?: string) => `${baseUrl}/selector/${query ? `?${query}` : ""}`,
}
