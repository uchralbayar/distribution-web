const baseUrl = "distributes"

export const DistributesRoutes = {
  get: (query?: string) => baseUrl + (query ? `?${query}` : ""),
  getExport: (query?: string) => `${baseUrl}/export` + (query ? `?${query}` : ""),
  create: baseUrl,
  getById: (id: string) => `${baseUrl}/${id}`,
  update: (id: string) => `${baseUrl}/${id}`,
  delete: (id: string) => `${baseUrl}/${id}`,
  getAllocatePackages: (distributeId: string, query?: string) =>
    `${baseUrl}/${distributeId}/allocate-packages` + (query ? `?${query}` : ""),
  addPackage: (id: string) => `${baseUrl}/${id}/packages`,
  removePackage: (id: string, packageId: string) => `${baseUrl}/${id}/packages/${packageId}`,
  toReady: (id: string) => `${baseUrl}/${id}/to-ready`,
  cancelReady: (id: string) => `${baseUrl}/${id}/cancel-ready`,
  getPackages: (id: string, query?: string) => `${baseUrl}/${id}/packages` + (query ? `?${query}` : ""),
  addPackages: (id: string) => `${baseUrl}/${id}/add-packages`,
  cancelPackages: (id: string) => `${baseUrl}/${id}/remove-packages`,
}
