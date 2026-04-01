const baseUrl = "/users"

export const routes = {
  get: () => baseUrl,
  getById: (id: string) => `${baseUrl}/${id}`,
  getLookup: () => `${baseUrl}/lookup`,
  create: () => baseUrl,
  update: (id: string) => `${baseUrl}/${id}`,
  delete: (id: string) => `${baseUrl}/${id}`,
  restore: (id: string) => `${baseUrl}/${id}/restore`,
  createOtp: (id: string) => `${baseUrl}/${id}/create-otp`,
  changeAvatar: () => `${baseUrl}/change-avatar`,
}
