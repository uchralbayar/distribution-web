import { MovementsRoutes } from "../../../api-routes"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation } from "@tanstack/react-query"

const resendIncomeToSapAsync = async (id: string) => {
  return await warehouseApi.put(MovementsRoutes.resendIncomeToSap(id))
}

export const useResendIncomeToSap = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["resend-income-to-sap", id],
    mutationFn: async () => await resendIncomeToSapAsync(id),
    retry: false,
  })

  return { isPending, mutateAsync }
}
