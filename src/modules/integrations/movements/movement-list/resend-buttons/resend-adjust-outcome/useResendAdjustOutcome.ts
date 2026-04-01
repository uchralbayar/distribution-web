import { MovementsRoutes } from "../../../api-routes"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation } from "@tanstack/react-query"

const resendAdjustOutcomeAsync = async (id: string) => {
  return await warehouseApi.put(MovementsRoutes.resendAdjustOutcome(id))
}

export const useResendAdjustOutcome = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["resend-adjust-outcome", id],
    mutationFn: async () => await resendAdjustOutcomeAsync(id),
    retry: false,
  })

  return { isPending, mutateAsync }
}
