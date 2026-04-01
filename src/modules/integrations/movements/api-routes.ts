const baseUrl = "/integrations/movements"

export const MovementsRoutes = {
  get: (query?: string) => baseUrl + (query ? `?${query}` : ""),
  getById: (id: string) => `${baseUrl}/${id}`,
  differenceToResolved: (id: string) => `${baseUrl}/${id}/difference-to-resolved`,
  differenceToApproved: (id: string) => `${baseUrl}/${id}/difference-to-approved`,
  differenceToCancelled: (id: string) => `${baseUrl}/${id}/difference-to-cancelled`,
  resendOutcome: (id: string) => `${baseUrl}/${id}/resend-outcome`,
  resendOutcomeToSap: (id: string) => `${baseUrl}/${id}/resend-outcome-to-sap`,
  resendIncome: (id: string) => `${baseUrl}/${id}/resend-income`,
  resendIncomeToSap: (id: string) => `${baseUrl}/${id}/resend-income-to-sap`,
  resendAdjustOutcome: (id: string) => `${baseUrl}/${id}/resend-adjust-outcome`,
  resendAdjustOutcomeToSap: (id: string) => `${baseUrl}/${id}/resend-adjust-outcome-to-sap`,
  resendAdjustIncome: (id: string) => `${baseUrl}/${id}/resend-adjust-income`,
  resendAdjustIncomeToSap: (id: string) => `${baseUrl}/${id}/resend-adjust-income-to-sap`,
  changeDifferenceReason: (id: string, incomeItemId: string) =>
    `${baseUrl}/${id}/income-items/${incomeItemId}/change-difference-reason`,
}
