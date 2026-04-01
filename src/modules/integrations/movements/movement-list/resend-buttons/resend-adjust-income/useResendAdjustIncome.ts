import { MovementsRoutes } from "../../../api-routes"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation } from "@tanstack/react-query"

const resendAdjustIncomeAsync = async (id: string) => {
  return await warehouseApi.put(MovementsRoutes.resendAdjustIncome(id))
}

export const useResendAdjustIncome = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["resend-adjust-income", id],
    mutationFn: async () => await resendAdjustIncomeAsync(id),
    retry: false,
  })

  return { isPending, mutateAsync }
}
