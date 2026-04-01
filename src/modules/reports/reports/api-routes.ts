const baseUrl = "/reports"

export const ReportsRoutes = {
  get: () => baseUrl,
  getById: (id: string) => `${baseUrl}/${id}`,
  getParameter: () => "/parameters",
}
