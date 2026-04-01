import { MovementsRoutes } from "../../../api-routes"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation } from "@tanstack/react-query"

const resendOutcomeToSapAsync = async (id: string) => {
  return await warehouseApi.put(MovementsRoutes.resendOutcomeToSap(id))
}

export const useResendOutcomeToSap = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["resend-outcome-to-sap", id],
    mutationFn: async () => await resendOutcomeToSapAsync(id),
    retry: false,
  })

  return { isPending, mutateAsync }
}
