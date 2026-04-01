import { MovementsRoutes } from "../../../api-routes"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation } from "@tanstack/react-query"

const resendAdjustIncomeToSapAsync = async (id: string) => {
  return await warehouseApi.put(MovementsRoutes.resendAdjustIncomeToSap(id))
}

export const useResendAdjustIncomeToSap = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["resend-adjust-income-to-sap", id],
    mutationFn: async () => await resendAdjustIncomeToSapAsync(id),
    retry: false,
  })

  return { isPending, mutateAsync }
}
