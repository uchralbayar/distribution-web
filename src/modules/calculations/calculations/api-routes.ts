const baseUrl = "/calculations"

export const CalculationsRoutes = {
  get: (query?: string) => baseUrl + (query ? `?${query}` : ""),
  create: baseUrl,
  getById: (id: string) => `${baseUrl}/${id}`,
  update: (id: string) => `${baseUrl}/${id}`,
  delete: (id: string) => `${baseUrl}/${id}`,
  cancelDistributes: (id: string) => `${baseUrl}/${id}/remove-distributes`,
  addDistributes: (id: string) => `${baseUrl}/${id}/add-distributes`,
  calculationGenerate: (id: string) => `${baseUrl}/${id}/generate-invoices`,
  cancelCalculationGenerate: (id: string) => `${baseUrl}/${id}/cancel-invoices-generated`,
  calculationSend: (id: string) => `${baseUrl}/${id}/send-invoices`,
  cancelCalculationSent: (id: string) => `${baseUrl}/${id}/cancel-invoices-sent`,
  completeCalculation: (id: string) => `${baseUrl}/${id}/complete`,
  cancelCalculationCompleted: (id: string) => `${baseUrl}/${id}/cancel-completed`,
  addDistribute: (id: string) => `${baseUrl}/${id}/distributes`,
  cancelDistribute: (id: string, distributeId: string) => `${baseUrl}/${id}/distributes/${distributeId}`,
  setDistance: (id: string, distributeId: string, deliveryId: string) =>
    `${baseUrl}/${id}/distributes/${distributeId}/deliveries/${deliveryId}/set-distance`,
  setTariff: (id: string, distributeId: string, packageId: string) =>
    `${baseUrl}/${id}/distributes/${distributeId}/packages/${packageId}/set-tariff`,
  calculateDistance: (id: string, distributeId: string, packageId: string) =>
    `${baseUrl}/${id}/distributes/${distributeId}/packages/${packageId}/calculate-distance`,
}
