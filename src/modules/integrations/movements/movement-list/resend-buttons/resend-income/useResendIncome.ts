import { MovementsRoutes } from "../../../api-routes"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation } from "@tanstack/react-query"

const resendIncomeAsync = async (id: string) => {
  return await warehouseApi.put(MovementsRoutes.resendIncome(id))
}

export const useResendIncome = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["resend-income", id],
    mutationFn: async () => await resendIncomeAsync(id),
    retry: false,
  })

  return { isPending, mutateAsync }
}
