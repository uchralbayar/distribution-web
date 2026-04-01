const baseUrl = "/storemans"

export const StoremansRoutes = {
  get: baseUrl,
  update: (id: string) => `${baseUrl}/${id}`,
}
