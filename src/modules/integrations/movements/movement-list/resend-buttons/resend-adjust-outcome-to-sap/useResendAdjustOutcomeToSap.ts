import { MovementsRoutes } from "../../../api-routes"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation } from "@tanstack/react-query"

const resendAdjustOutcomeToSapAsync = async (id: string) => {
  return await warehouseApi.put(MovementsRoutes.resendAdjustOutcomeToSap(id))
}

export const useResendAdjustOutcomeToSap = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["resend-adjust-outcome-to-sap", id],
    mutationFn: async () => await resendAdjustOutcomeToSapAsync(id),
    retry: false,
  })

  return { isPending, mutateAsync }
}
